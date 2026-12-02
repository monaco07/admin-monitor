import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core'
import { provideRouter } from '@angular/router'

import { routes } from './app.routes'
import { provideOptimus } from '@openng/optimus-ui/config'
import Aura from '@openng/optimus-ui-themes/aura'
import { AuthService } from './features/auth/auth.service'
import { firstValueFrom } from 'rxjs'
import { HostStateService } from './features/host/hostState.service'

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideOptimus({
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: false,
        },
      },
    }),
    // Ohne das ging login nicht- hostDaten nicht priorisieren zuerst mal push ups
   
    /* provideAppInitializer(() => {
      const hostStateService = inject(HostStateService)
      return firstValueFrom(hostStateService.reload())
    }),
    */

    provideAppInitializer(() => {
      const authService = inject(AuthService)
      return firstValueFrom(authService.loadUser())
    }),
  ],
}
