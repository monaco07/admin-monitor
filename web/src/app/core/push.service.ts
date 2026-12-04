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
	private http = inject(HttpClient)

	private installationId: string | null = null
	private registered = false

	async initialize(): Promise<void> {
		if (!(await isSupported())) return

		const app = initializeApp(firebaseConfig)
		const messaging = getMessaging(app)

		onMessage(messaging, (payload) => {
			console.log('Push empfangen:', payload)

			if (Notification.permission !== 'granted') return

			const title = payload.notification?.title ?? 'PushUps'
			const options: NotificationOptions = {
				body: payload.notification?.body ?? '',
				// icon: '/assets/icon.png',
				// badge: '/assets/badge.png',
                // TODO: icons
				data: payload.data,
			}

			new Notification(title, options)
		})

		if (Notification.permission === 'default') {
			await Notification.requestPermission()
		}

		if (Notification.permission !== 'granted') return

		onRegistered(messaging, (installationId) => {
			this.installationId = installationId
		})

		onUnregistered(messaging, (installationId) => {
			this.installationId = null
			this.registered = false
		})

		await register(messaging, { vapidKey })
	}

	registerBackend(): void {
		if (!this.installationId || this.registered) return

		this.http
			.post('api/v1/push/register', { fid: this.installationId }, { withCredentials: true })
			.subscribe({
				next: () => (this.registered = true),
				error: (err) => console.error('Push-Registrierung fehlgeschlagen:', err),
			})
	}
}
