import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { UserService } from '../services/user.service';

@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
  constructor(private us: UserService, private router: Router) {}
  canActivate(): boolean {
    if (this.us.getRole() === 'ADMIN') return true;
    this.router.navigate([this.us.isLoggedIn() ? '/user' : '/login']);
    return false;
  }
}