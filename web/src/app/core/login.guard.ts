import { CanActivateFn, Router } from '@angular/router'
import { AuthService } from '../features/auth/auth.service'
import { inject } from '@angular/core'

export const loginGuard: CanActivateFn = (route) => {
	const authService = inject(AuthService)
	const router = inject(Router)

	const logoutParam = route.queryParamMap.get('logout')

	if (authService.isAuthenticated()) {
		if (logoutParam === 'true') {
			authService.logout()
			return true
		}

		return router.createUrlTree(['/'])
	}

	return true
}
