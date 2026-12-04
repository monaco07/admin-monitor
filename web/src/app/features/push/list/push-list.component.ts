import { Component, inject, OnInit, signal } from '@angular/core'
import { PushManageService, PushUp } from '../pushmanage.service'

@Component({
	imports: [],
	selector: 'app-push-list',
	templateUrl: './push-list.component.html',
})
export class PushListComponent implements OnInit {
	private pushManageService = inject(PushManageService)
	protected pushUps = signal<null | PushUp[]>(null)

	ngOnInit(): void {
		this.pushManageService.getPushUps().subscribe({
			next: (res: PushUp[]) => {
				this.pushUps.set(res)
				console.log(res)
			},
		})
	}
}
