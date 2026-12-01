import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';
import { CartService } from '../../services/cart.service';
import { ProductListComponent } from '../product-list/product-list.component';

@Component({
  selector: 'app-user-dashboard', standalone: true,
  imports: [RouterLink, CurrencyPipe, ProductListComponent],
  templateUrl: './user-dashboard.component.html'
})
export class UserDashboardComponent {
  constructor(public us: UserService, public cart: CartService) {}
}