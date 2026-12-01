import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { User } from '../models/models';

@Injectable({ providedIn: 'root' })
export class UserService {
  // Relative URL: in dev, proxy.conf.json forwards /api to the Tomcat backend
  private api = '/api/users';

  currentUser: User | null = JSON.parse(localStorage.getItem('user') || 'null');

  constructor(private http: HttpClient, private router: Router) {}

  registerUser(user: User): Observable<any> {
    return this.http.post(`${this.api}/register`, user);
  }

  loginUser(email: string, password: string): Observable<User> {
    return this.http.post<User>(`${this.api}/login`, { email, password }).pipe(
      tap(u => {
        this.currentUser = u;
        localStorage.setItem('user', JSON.stringify(u));
      })
    );
  }

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.api);
  }

  logout(): void {
    this.currentUser = null;
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean { return !!this.currentUser; }
  getRole(): string | null { return this.currentUser?.role ?? null; }
}
