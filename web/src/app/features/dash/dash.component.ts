import { Component, computed, effect, inject, Inject, OnInit, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { SelectModule } from '@openng/optimus-ui/select'
import { TabsModule } from '@openng/optimus-ui/tabs'
import { HostStateService } from '../host/hostState.service'
import { PushListComponent } from '../push-list/push-list.component';

interface Device {
  id: string
  name: string
}

interface Statistic {
  id: string
  name: string
}

@Component({
  imports: [TabsModule, SelectModule, FormsModule, PushListComponent],
  selector: 'app-dash',
  templateUrl: './dash.component.html',
})
export class DashComponent {

  private hostStateService = inject(HostStateService)
  protected hosts = this.hostStateService.hosts()
  devices = [
    { title: 'RPI', value: '0' },
    { title: 'VPS', value: '1'},
  ]
  statistics = [
    { title: 'CPU', value: '0'},
    { title: 'RAM', value: '1'},
    { title: 'DISK', value: '2' },
  ]

  selectedStatistic = signal('1')
  selectedDevice = signal('0')

  selection = computed(() => ({
    device: this.selectedDevice(),
    statistic: this.selectedStatistic(),
  }))

  constructor() {
    effect(() => {
          console.log("DASH COMPONENT START")
      const device = this.selectedDevice()
      const statistic = this.selectedStatistic()

      console.log('Auswahl geändert:', device, statistic)

      //this.loadDashboard(device, statistic);
    })
  }
}
