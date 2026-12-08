import { Component, inject, OnInit, signal } from '@angular/core'
import { PushManageService, PushUp } from '../pushmanage.service'
import { DialogService, DynamicDialogModule, DynamicDialogRef } from '@openng/optimus-ui/dynamicdialog'
import { PushAddComponent } from '../add/push-add.component'
import { ButtonModule, Button } from '@openng/optimus-ui/button';
import { TableModule, Table } from '@openng/optimus-ui/table';
import { DatePipe } from '@angular/common';
import { DividerModule } from '@openng/optimus-ui/divider';
@Component({
	imports: [Button, DynamicDialogModule, TableModule, DatePipe, DividerModule],
	selector: 'app-push',
	templateUrl: './push.component.html',
	providers: [DialogService],

})
export class PushComponent implements OnInit {
	private pushManageService = inject(PushManageService)
	private dialogService = inject(DialogService)

	protected pushUps = signal<null | PushUp[]>(null)

	ref: DynamicDialogRef<PushAddComponent> | undefined

	ngOnInit(): void {
		this.pushManageService.getPushUps().subscribe({
			next: (res: PushUp[]) => {
				this.pushUps.set(res)
				console.log(res)
			},
		})
	}

	openPushCreatePopUp() {
		this.ref =
			this.dialogService.open(PushAddComponent, {
				modal: true,
				closeOnEscape: true,
				dismissableMask: true,
				// TODO closeOnEscape und dismissableMask funktionieren nicht
				draggable: false,
			}) || undefined
	}
}
