import { Routes } from '@angular/router';
import { SuppliersComponent } from './pages/suppliers.component';
import { ProductsComponent } from './pages/products.component';
import { OrdersComponent } from './pages/orders.component';

export const routes: Routes = [
  { path: '', redirectTo: 'suppliers', pathMatch: 'full' },
  { path: 'suppliers', component: SuppliersComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'orders', component: OrdersComponent },
  { path: '**', redirectTo: 'suppliers' },
];
