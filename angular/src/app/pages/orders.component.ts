import { Component, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ApiService, Order } from '../api.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [DatePipe],
  template: `
    <h2>Commandes <small>GET /orders</small></h2>

    @if (error) {
      <p class="error">{{ error }}</p>
    } @else if (orders === null) {
      <p>Chargement…</p>
    } @else {
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Article</th>
            <th>Quantité</th>
            <th>Date</th>
            <th>Statut</th>
          </tr>
        </thead>
        <tbody>
          @for (o of orders; track o.id) {
            <tr>
              <td>{{ o.id }}</td>
              <td>{{ o.product_id }}</td>
              <td>{{ o.quantity }}</td>
              <td>{{ o.order_date | date: 'short' }}</td>
              <td>{{ o.status }}</td>
            </tr>
          }
        </tbody>
      </table>
    }
  `,
  styles: [`h2 small { color: var(--muted); font-size: 0.8rem; font-weight: 400; }`],
})
export class OrdersComponent implements OnInit {
  private api = inject(ApiService);
  orders: Order[] | null = null;
  error = '';

  ngOnInit(): void {
    this.api.getOrders().subscribe({
      next: (data) => (this.orders = data),
      error: (err) => (this.error = `Erreur API : ${err.message}`),
    });
  }
}
