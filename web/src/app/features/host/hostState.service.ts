import { Host, inject, Service, signal } from '@angular/core'
import { HostDTO } from './host.dto'
import { HttpClient } from '@angular/common/http'
import { HostService } from './host.service'
import { EMPTY, finalize, tap } from 'rxjs'

@Service()
export class HostStateService {
    private hostService = inject(HostService)
	private _hosts = signal<HostDTO[]>([])
	private _isLoading = signal<boolean>(false)

	public readonly hosts = this._hosts.asReadonly()
	public readonly isLoading = this._isLoading.asReadonly()

reload() {
    if (this._isLoading()) {
        return EMPTY;
    }

    this._isLoading.set(true);

    return this.hostService.getHosts().pipe(
        tap(hosts => this._hosts.set(hosts)),
        finalize(() => this._isLoading.set(false))
    );
}
	getHostByID(id: number): HostDTO | null{
		return this.hosts().find(h => h.id === id) || null
	}
}
