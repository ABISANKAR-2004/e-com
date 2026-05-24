import { Component } from '@angular/core';
import { CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { ToastService } from '../../core/services/toast.service';
import { Product } from '../../core/models/product.model';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-admin-product-list',
  standalone: true,
  imports: [NgIf, NgFor, CurrencyPipe, RouterLink, LoadingSpinnerComponent],
  template: `
    <section class="py-5">
      <div class="container">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="section-title">Admin Products</h2>
          <a class="btn btn-primary" routerLink="/admin/products/new">Add Product</a>
        </div>

        <app-loading-spinner *ngIf="loading"></app-loading-spinner>

        <div class="table-responsive" *ngIf="!loading">
          <table class="table align-middle">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Category</th>
                <th class="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let product of products">
                <td>
                  <div class="d-flex align-items-center gap-2">
                    <img width="56" height="56" class="rounded" [src]="product.imageUrls[0]" [alt]="product.title" />
                    <div>
                      <div class="fw-semibold">{{ product.title }}</div>
                      <small class="text-muted">{{ product.description }}</small>
                    </div>
                  </div>
                </td>
                <td>{{ product.price | currency }}</td>
                <td>{{ product.stock }}</td>
                <td>{{ product.category }}</td>
                <td class="text-end">
                  <a class="btn btn-outline-primary btn-sm me-2" [routerLink]="['/admin/products', product.id, 'edit']">Edit</a>
                  <button class="btn btn-outline-danger btn-sm" (click)="remove(product)">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `
})
export class AdminProductListComponent {
  loading = true;
  products: Product[] = [];

  constructor(private readonly productService: ProductService, private readonly toastService: ToastService) {
    this.fetch();
  }

  fetch(): void {
    this.loading = true;
    this.productService.getProducts({ page: 0, size: 100 }).subscribe((page) => {
      this.products = page.content;
      this.loading = false;
    });
  }

  remove(product: Product): void {
    if (!confirm(`Delete ${product.title}?`)) {
      return;
    }
    this.productService.deleteProduct(product.id).subscribe(() => {
      this.toastService.show({
        title: 'Deleted',
        message: `${product.title} removed.`,
        variant: 'danger'
      });
      this.fetch();
    });
  }
}
