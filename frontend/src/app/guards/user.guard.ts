import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { UserService } from '../services/user.service';

@Injectable({ providedIn: 'root' })
export class UserGuard implements CanActivate {
  constructor(private us: UserService, private router: Router) {}
  canActivate(): boolean {
    if (this.us.getRole() === 'USER') return true;
    this.router.navigate([this.us.isLoggedIn() ? '/admin' : '/login']);
    return false;
  }
}
