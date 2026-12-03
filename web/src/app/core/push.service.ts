import { inject, Injectable } from '@angular/core'

import { initializeApp } from 'firebase/app'

import {
	getMessaging,
	isSupported,
	register,
	onRegistered,
	onUnregistered,
	onMessage,
} from 'firebase/messaging'

import { firebaseConfig, vapidKey } from './firebase.config'
import { HttpClient } from '@angular/common/http'

@Injectable({ providedIn: 'root' })
export class PushService {
    private http = inject(HttpClient);

    private installationId: string | null = null;
    private registered = false;

    async initialize(): Promise<void> {
        if (!(await isSupported())) return;

        const app = initializeApp(firebaseConfig);
        const messaging = getMessaging(app);

        onMessage(messaging, (payload) => {
            console.log('Push empfangen:', payload);
        });

        if (Notification.permission === 'default') {
            await Notification.requestPermission();
        }

        if (Notification.permission !== 'granted') return;

        onRegistered(messaging, (installationId) => {
            this.installationId = installationId;
            this.registerBackend();
        });

        onUnregistered(messaging, (installationId) => {
            this.installationId = null;
            this.registered = false;
        });

        await register(messaging, { vapidKey });
    }

    registerBackend(): void {
        if (!this.installationId || this.registered) return;

        this.http.post(
            'api/v1/push/register',
            { token: this.installationId },
            { withCredentials: true },
        ).subscribe({
            next: () => this.registered = true,
            error: (err) => console.error('Push-Registrierung fehlgeschlagen:', err)
        });
    }
}