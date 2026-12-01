import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { UserService } from '../../services/user.service';
import { ProductListComponent } from '../product-list/product-list.component';

@Component({
  selector: 'app-admin-dashboard', standalone: true,
  imports: [RouterLink, ProductListComponent],
  templateUrl: './admin-dashboard.component.html'
})
export class AdminDashboardComponent implements OnInit {
  totalProducts = 0;
  totalUsers = 0;

  constructor(private ps: ProductService, public us: UserService) {}

  ngOnInit() { this.loadStats(); }

  loadStats() {
    this.ps.getProducts().subscribe(p => this.totalProducts = p.length);
    this.us.getAllUsers().subscribe(u => this.totalUsers = u.length);
  }
}
