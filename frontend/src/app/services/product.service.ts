import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Product } from '../models/models';

// Shape the Java backend (ProductServlet) sends/receives
interface ApiProduct {
  id?: number;
  productName: string;
  category: string;
  price: number;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  // Relative URL: in dev, proxy.conf.json forwards /api to the Tomcat backend
  private api = '/api/products';

  constructor(private http: HttpClient) {}

  private fromApi(a: ApiProduct): Product {
    return { id: a.id, name: a.productName, category: a.category, price: a.price, quantity: a.quantity };
  }

  private toApi(p: Product): ApiProduct {
    return { productName: p.name, category: p.category, price: Number(p.price), quantity: Number(p.quantity ?? 0) };
  }

  getProducts(): Observable<Product[]> {
    return this.http.get<ApiProduct[]>(this.api).pipe(map(list => list.map(a => this.fromApi(a))));
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<ApiProduct>(`${this.api}/${id}`).pipe(map(a => this.fromApi(a)));
  }

  addProduct(p: Product): Observable<any> {
    return this.http.post(this.api, this.toApi(p));
  }

  updateProduct(id: number, p: Product): Observable<any> {
    return this.http.put(`${this.api}/${id}`, this.toApi(p));
  }

  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }
}
