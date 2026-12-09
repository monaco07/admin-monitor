import { HttpClient } from '@angular/common/http'
import { inject, Service, signal } from '@angular/core'
import { firstValueFrom, Observable, tap } from 'rxjs'
import { HostDTO, UpdatedAPITokenDTO } from './host.dto'

@Service({ autoProvided: true })
export class HostService {
	private http = inject(HttpClient)
	private _hosts = signal<HostDTO[] | null>(null)
	public readonly hosts = this._hosts.asReadonly()
	private loadPromise: Promise<HostDTO[]> | null = null

	createHost(hostname: string, description: string | null) {
		return this.http.post(
			'/api/v1/host',
			{
				hostname: hostname,
				description: description,
			},
			{
				withCredentials: true,
			},
		)
	}

	ensureLoaded(): Promise<HostDTO[]> {
		const hosts = this._hosts()

		if (hosts !== null) {
			return Promise.resolve(hosts)
		}

		if (this.loadPromise === null) {
			this.loadPromise = firstValueFrom(this.reload()).catch((error: unknown) => {
				this.loadPromise = null
				throw error
			})
		}

		return this.loadPromise
	}

	reload(): Observable<HostDTO[]> {
		return this.http
			.get<HostDTO[]>('/api/v1/host', {
				withCredentials: true,
			})
			.pipe(tap((data) => this._hosts.set(data)))
	}

	getHostByID(id: number) {
		return this.hosts()?.find((h) => h.id === id) || null
	}

	generateToken(hostID: number) {
		return this.http.post<UpdatedAPITokenDTO>(
			'/api/v1/host/updateToken',
			{ id: hostID },
			{ withCredentials: true },
		)
	}
}
