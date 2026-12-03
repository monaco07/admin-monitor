import { Component, inject, OnInit, signal } from '@angular/core'
import { PushListService, PushUp } from './pushlist.service'

@Component({
	imports: [],
	selector: 'app-push-list',
	templateUrl: './push-list.component.html',
})
export class PushListComponent implements OnInit {
	private pushListService = inject(PushListService)
	protected pushUps = signal<null | PushUp[]>(null)

	ngOnInit(): void {
		this.pushListService.getPushUps().subscribe({
			next: (res: PushUp[]) => {
				this.pushUps.set(res)
				console.log(res)
			},
		})
	}
}
