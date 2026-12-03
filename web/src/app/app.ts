import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PushService } from './core/push.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  private readonly pushService = inject(PushService);
  async ngOnInit(): Promise<void> {
    await this.pushService.initialize();
  }
}
