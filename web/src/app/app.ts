import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PushService } from './core/push.service';
import { AuthService } from './features/auth/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  private readonly pushService = inject(PushService);
  private readonly authService = inject(AuthService);
  async ngOnInit(): Promise<void> {
    await this.pushService.initialize();

    // AuthService und PushService bleiben unabhängig. Die App koordiniert
    // die Registrierung, sobald eine bestehende Session geladen wurde.
    if (this.authService.isAuthenticated()) {
      this.pushService.registerBackend();
    }
  }
}
