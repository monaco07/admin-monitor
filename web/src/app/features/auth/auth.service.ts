import { computed, inject, Service, signal } from '@angular/core'
import { UserDTO } from '../../core/user.interface'
import { HttpClient } from '@angular/common/http'
import { catchError, Observable, of, tap, throwError } from 'rxjs'
import { PushService } from '../../core/push.service'

@Service()
export class AuthService {
  private http = inject(HttpClient)
  private user = signal<UserDTO | null>(null)
  readonly currentUser = this.user.asReadonly()

  readonly isAuthenticated = computed(() => this.user() !== null)

  loadUser() {
    return this.http.get<UserDTO>('/api/v1/auth/me', { withCredentials: true }).pipe(
      tap((user) => this.user.set(user)),
      catchError(() => {
        this.user.set(null)
        console.log("Fehler gefunden")
        return of(null)
      }),
    )
  }
  login(username: string, password: string): Observable<UserDTO | null> {
    return this.http
      .post<UserDTO>(
        '/api/v1/auth/login',
        {
          username: username,
          password: password,
        },
        {
          withCredentials: true,
        },
      )
      .pipe(
        tap((user) => {
        
          this.user.set(user)
          console.log("rufe register Backend au")
          const pushService = inject(PushService)
          pushService.registerBackend()
        }),
        catchError((error) => {
          console.log(error)
          console.log("error")
          this.user.set(null)
          return throwError(() => error)
        }),
      )
  }

  logout() {
    this.http
      .get('/api/v1/auth/logout', {
        withCredentials: true,
      })
      .subscribe({
        next: () => {
          this.user.set(null)
        },
      })
  }
}
