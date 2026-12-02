import { Service } from '@angular/core'

export type Priority = "HIGH" | "MID" | "LOW"

export interface PushUp{
    service_id: string
    priority: Priority
    content: string
}

@Service()
export class PushService {
	getPushUps(): PushUp[] {
		return []
	}
}
