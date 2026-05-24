import { Component } from '@angular/core';
import { AsyncPipe, NgIf, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../../core/services/cart.service';
import { SearchService } from '../../../core/services/search.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, AsyncPipe, NgIf, NgClass, FormsModule],
  template: `
    <nav class="sticky-topbar bg-white bg-opacity-75 border-bottom">
      <div class="container py-2">
        <div class="d-flex align-items-center justify-content-between gap-3">
          <a class="navbar-brand fw-bold" routerLink="/">
            <i class="bi bi-bag-check-fill text-primary me-2"></i>NovaMart
          </a>

          <form class="flex-grow-1 d-none d-lg-flex" (submit)="$event.preventDefault()">
            <div class="input-group">
              <span class="input-group-text bg-transparent"><i class="bi bi-search"></i></span>
              <input
                class="form-control"
                type="search"
                placeholder="Search for products"
                [(ngModel)]="query"
                name="query"
                (ngModelChange)="onSearch($event)"
              />
            </div>
          </form>

          <div class="d-flex align-items-center gap-3">
            <div class="dropdown d-none d-lg-block">
              <button class="btn btn-outline-secondary dropdown-toggle" data-bs-toggle="dropdown">
                Categories
              </button>
              <ul class="dropdown-menu">
                <li><a class="dropdown-item" routerLink="/" (click)="selectCategory('')">All</a></li>
                <li><a class="dropdown-item" routerLink="/" (click)="selectCategory('Audio')">Audio</a></li>
                <li><a class="dropdown-item" routerLink="/" (click)="selectCategory('Wearables')">Wearables</a></li>
                <li><a class="dropdown-item" routerLink="/" (click)="selectCategory('Home')">Home</a></li>
                <li><a class="dropdown-item" routerLink="/" (click)="selectCategory('Kitchen')">Kitchen</a></li>
              </ul>
            </div>
            <a class="btn btn-outline-primary position-relative" routerLink="/cart">
              <i class="bi bi-cart"></i>
              <span
                class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                *ngIf="(cartService.items$ | async)?.length"
              >
                {{ (cartService.items$ | async)?.length }}
              </span>
            </a>
            <button class="btn btn-outline-dark" (click)="toggleTheme()">
              <i class="bi" [ngClass]="theme === 'dark' ? 'bi-sun' : 'bi-moon'"></i>
            </button>
            <a class="btn btn-primary" routerLink="/admin/products">Admin</a>
          </div>
        </div>

        <div class="d-lg-none mt-3">
          <div class="input-group">
            <span class="input-group-text bg-transparent"><i class="bi bi-search"></i></span>
            <input
              class="form-control"
              type="search"
              placeholder="Search for products"
              [(ngModel)]="query"
              name="mobileQuery"
              (ngModelChange)="onSearch($event)"
            />
          </div>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  query = '';
  theme: 'light' | 'dark' = 'light';

  constructor(readonly cartService: CartService, private readonly searchService: SearchService) {
    this.theme = document.body.classList.contains('dark') ? 'dark' : 'light';
  }

  onSearch(query: string): void {
    this.searchService.setQuery(query);
  }

  selectCategory(category: string): void {
    this.searchService.setCategory(category);
  }

  toggleTheme(): void {
    if (this.theme === 'dark') {
      document.body.classList.remove('dark');
      this.theme = 'light';
      return;
    }
    document.body.classList.add('dark');
    this.theme = 'dark';
  }
}
