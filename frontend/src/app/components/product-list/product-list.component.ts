import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/models';
import { ProductService } from '../../services/product.service';
import { UserService } from '../../services/user.service';
import { CartService } from '../../services/cart.service';
import { CategoryPipe } from '../../pipes/category.pipe';

@Component({
  selector: 'app-product-list', standalone: true,
  imports: [FormsModule, RouterLink, CurrencyPipe, CategoryPipe],
  templateUrl: './product-list.component.html'
})
export class ProductListComponent implements OnInit {
  @Output() changed = new EventEmitter<void>();
  products: Product[] = [];
  searchText = '';

  constructor(private ps: ProductService, public us: UserService, private cart: CartService) {}

  ngOnInit() { this.load(); }
  load() { this.ps.getProducts().subscribe(d => this.products = d); }

  get filtered(): Product[] {
    return this.products.filter(p => p.name.toLowerCase().includes(this.searchText.toLowerCase()));
  }
  addToCart(p: Product) { this.cart.addToCart(p); }

  delete(id?: number) {
    if (id && confirm('Delete this product?')) {
      this.ps.deleteProduct(id).subscribe(() => { this.load(); this.changed.emit(); });
    }
  }
}
