import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../../core/models/product.model';
import { RatingComponent } from '../rating/rating.component';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, RatingComponent],
  template: `
    <div class="app-surface card-hover h-100">
      <a class="text-decoration-none" [routerLink]="['/products', product.id]">
        <div class="image-zoom">
          <img class="img-fluid rounded-top" [src]="product.imageUrls[0]" [alt]="product.title" />
        </div>
        <div class="p-3">
          <h6 class="fw-semibold text-truncate">{{ product.title }}</h6>
          <app-rating [rating]="product.rating"></app-rating>
          <p class="text-muted small mt-2">{{ product.description }}</p>
          <div class="d-flex align-items-center justify-content-between mt-3">
            <span class="fw-bold">{{ product.price | currency }}</span>
            <span class="badge bg-light text-dark">{{ product.category }}</span>
          </div>
        </div>
      </a>
      <div class="p-3 pt-0">
        <button class="btn btn-primary w-100" (click)="add.emit(product)">
          <i class="bi bi-bag-plus me-1"></i>Add to Cart
        </button>
      </div>
    </div>
  `
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() add = new EventEmitter<Product>();
}
