import { Routes } from '@angular/router'
import { authGuard } from './core/auth.guard'
import { loginGuard } from './core/login.guard'

export const routes: Routes = [
	{
		canActivate: [authGuard],
		path: '',
		loadComponent: () => import('./features/home/home.component').then((c) => c.HomeComponent),
	},
	{
		canActivate: [loginGuard],
		path: 'login',
		loadComponent: () =>
			import('./features/auth/login/login.component').then((c) => c.LoginComponent),
	},

	{
		path: 'host/:id',
		loadComponent: () => import('./features/host/host.component').then((c) => c.HostComponent),
	},
]
