import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

export interface Supplier {
  id: number;
  name: string;
  email: string;
  phone: string;
  created_at: string;
}

export interface Product {
  id: number;
  sku: string;
  name: string;
  price_ht: string;
  stock_quantity: number;
  supplier_id: number;
  created_at: string;
}

export interface Order {
  id: number;
  product_id: number;
  quantity: number;
  order_date: string;
  status: string;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private base = environment.apiUrl;

  getSuppliers(): Observable<Supplier[]> {
    return this.http.get<Supplier[]>(`${this.base}/suppliers`);
  }

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.base}/products`);
  }

  getOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.base}/orders`);
  }
}
