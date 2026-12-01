import { Injectable } from '@angular/core';
import { CartItem, Product } from '../models/models';

@Injectable({ providedIn: 'root' })
export class CartService {
  items: CartItem[] = [];

  addToCart(p: Product) {
    const found = this.items.find(i => i.product.id === p.id);
    found ? found.qty++ : this.items.push({ product: p, qty: 1 });
  }
  remove(id?: number) { this.items = this.items.filter(i => i.product.id !== id); }
  get total(): number { return this.items.reduce((s, i) => s + i.product.price * i.qty, 0); }
  get count(): number { return this.items.reduce((s, i) => s + i.qty, 0); }
  clear() { this.items = []; }
}
