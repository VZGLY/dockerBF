import { Component, OnInit, inject } from '@angular/core';
import { ApiService, Product } from '../api.service';

@Component({
  selector: 'app-products',
  standalone: true,
  template: `
    <h2>Articles <small>GET /products</small></h2>

    @if (error) {
      <p class="error">{{ error }}</p>
    } @else if (products === null) {
      <p>Chargement…</p>
    } @else {
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>SKU</th>
            <th>Nom</th>
            <th>Prix HT</th>
            <th>Stock</th>
            <th>Fournisseur</th>
          </tr>
        </thead>
        <tbody>
          @for (p of products; track p.id) {
            <tr>
              <td>{{ p.id }}</td>
              <td>{{ p.sku }}</td>
              <td>{{ p.name }}</td>
              <td>{{ p.price_ht }} €</td>
              <td>{{ p.stock_quantity }}</td>
              <td>{{ p.supplier_id }}</td>
            </tr>
          }
        </tbody>
      </table>
    }
  `,
  styles: [`h2 small { color: var(--muted); font-size: 0.8rem; font-weight: 400; }`],
})
export class ProductsComponent implements OnInit {
  private api = inject(ApiService);
  products: Product[] | null = null;
  error = '';

  ngOnInit(): void {
    this.api.getProducts().subscribe({
      next: (data) => (this.products = data),
      error: (err) => (this.error = `Erreur API : ${err.message}`),
    });
  }
}
