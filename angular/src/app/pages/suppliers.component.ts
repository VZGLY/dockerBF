import { Component, OnInit, inject } from '@angular/core';
import { ApiService, Supplier } from '../api.service';

@Component({
  selector: 'app-suppliers',
  standalone: true,
  template: `
    <h2>Fournisseurs <small>GET /suppliers</small></h2>

    @if (error) {
      <p class="error">{{ error }}</p>
    } @else if (suppliers === null) {
      <p>Chargement…</p>
    } @else {
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Email</th>
            <th>Téléphone</th>
          </tr>
        </thead>
        <tbody>
          @for (s of suppliers; track s.id) {
            <tr>
              <td>{{ s.id }}</td>
              <td>{{ s.name }}</td>
              <td>{{ s.email }}</td>
              <td>{{ s.phone }}</td>
            </tr>
          }
        </tbody>
      </table>
    }
  `,
  styles: [`h2 small { color: var(--muted); font-size: 0.8rem; font-weight: 400; }`],
})
export class SuppliersComponent implements OnInit {
  private api = inject(ApiService);
  suppliers: Supplier[] | null = null;
  error = '';

  ngOnInit(): void {
    this.api.getSuppliers().subscribe({
      next: (data) => (this.suppliers = data),
      error: (err) => (this.error = `Erreur API : ${err.message}`),
    });
  }
}
