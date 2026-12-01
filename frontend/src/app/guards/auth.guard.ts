import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { UserService } from '../services/user.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private us: UserService, private router: Router) {}
  canActivate(): boolean {
    if (this.us.isLoggedIn()) return true;
    this.router.navigate(['/login']);
    return false;
  }
}
