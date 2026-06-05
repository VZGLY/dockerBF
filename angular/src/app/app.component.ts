import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header>
      <h1>🏭 ERP — Front Angular</h1>
      <nav>
        <a routerLink="/suppliers" routerLinkActive="active">Fournisseurs</a>
        <a routerLink="/products" routerLinkActive="active">Articles</a>
        <a routerLink="/orders" routerLinkActive="active">Commandes</a>
      </nav>
    </header>
    <main>
      <router-outlet />
    </main>
  `,
  styles: [
    `
      header {
        padding: 1rem 2rem;
        border-bottom: 1px solid var(--border);
      }
      h1 {
        margin: 0 0 0.8rem;
        font-size: 1.4rem;
      }
      nav {
        display: flex;
        gap: 0.5rem;
      }
      nav a {
        padding: 0.45rem 1rem;
        border-radius: 6px;
        background: var(--card);
        border: 1px solid var(--border);
      }
      nav a.active {
        background: var(--accent);
        color: #0b1220;
        font-weight: 600;
      }
      main {
        padding: 2rem;
        max-width: 1000px;
        margin: 0 auto;
      }
    `,
  ],
})
export class AppComponent {}
