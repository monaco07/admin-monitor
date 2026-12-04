import { HttpClient } from '@angular/common/http'
import { inject, Service } from '@angular/core'
import { Observable } from 'rxjs'

export type Priority = 'HIGH' | 'MID' | 'LOW'

export interface PushUp {
	service: string
	priority: Priority
	description: string
}

@Service()
export class PushManageService {
	private http = inject(HttpClient)

	getPushUps(): Observable<PushUp[]> {
		return this.http.get<PushUp[]>('/api/v1/push', { withCredentials: true })
	}

	createPushup(pushUp: PushUp[]) {
		return this.http.post('/api/v1/push', pushUp, {
			withCredentials: true,
		})
	}
}
