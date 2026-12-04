import { Component, inject } from '@angular/core'
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'
import { DynamicDialogRef } from '@openng/optimus-ui/dynamicdialog'
import { FloatLabel, FloatLabelModule } from '@openng/optimus-ui/floatlabel'
import { Button } from '@openng/optimus-ui/button'
import { InputTextModule } from '@openng/optimus-ui/inputtext'
import { PushManageService, PushUp } from '../pushmanage.service'

@Component({
	imports: [Button, FloatLabel, FloatLabelModule, InputTextModule, ReactiveFormsModule],
	selector: 'app-push-add',
	templateUrl: './push-add.component.html',
})
export class PushAddComponent {
	private pushManageService = inject(PushManageService)
	save() {
		if (this.form.invalid) {
			this.form.markAllAsTouched()
			return
		}
		const service = this.form.value.service as string // Ist string, weil form required
		const description = this.form.value.description as string

		const pushUp: PushUp = {
			service,
			description,
			priority: "MID"
		}
		this.pushManageService.createPushup(pushUp).subscribe()
		this.close()
	}
	private ref = inject(DynamicDialogRef)
	private fb = inject(FormBuilder)

	close() {
		this.ref.destroy()
	}

	protected form = this.fb.group({
		service: ['Manual PushUp', [Validators.required]],
		description: [''],
	})
}
