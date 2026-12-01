import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart', standalone: true, imports: [CurrencyPipe, RouterLink],
  templateUrl: './cart.component.html'
})
export class CartComponent {
  constructor(public cart: CartService) {}
}