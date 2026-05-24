import { Component } from '@angular/core';
import { CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { filter, map, switchMap } from 'rxjs';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';
import { Product } from '../../core/models/product.model';
import { RatingComponent } from '../../shared/components/rating/rating.component';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [
    NgIf,
    NgFor,
    CurrencyPipe,
    FormsModule,
    RatingComponent,
    ProductCardComponent
  ],
  template: `
    <section class="py-5" *ngIf="product; else loadingBlock">
      <div class="container">
        <div class="row g-4">
          <div class="col-12 col-lg-6">
            <div class="app-surface p-3">
              <img class="img-fluid rounded" [src]="selectedImage" [alt]="product.title" />
            </div>
            <div class="d-flex gap-2 mt-3">
              <button
                class="btn btn-light border"
                *ngFor="let image of product.imageUrls"
                (click)="selectedImage = image"
              >
                <img width="56" height="56" class="rounded" [src]="image" [alt]="product.title" />
              </button>
            </div>
          </div>
          <div class="col-12 col-lg-6">
            <div class="app-surface p-4">
              <span class="badge bg-secondary-subtle text-secondary">{{ product.category }}</span>
              <h2 class="fw-bold mt-3">{{ product.title }}</h2>
              <app-rating [rating]="product.rating"></app-rating>
              <p class="text-muted mt-3">{{ product.description }}</p>
              <div class="d-flex align-items-center gap-3 mt-3">
                <h3 class="fw-bold mb-0">{{ product.price | currency }}</h3>
                <span class="text-muted">Stock: {{ product.stock }}</span>
              </div>
              <div class="d-flex align-items-center gap-2 mt-4">
                <label class="form-label mb-0">Qty</label>
                <input type="number" min="1" class="form-control" style="width: 100px;" [(ngModel)]="quantity" />
              </div>
              <button class="btn btn-primary mt-4" (click)="addToCart(product)">
                <i class="bi bi-bag-plus me-2"></i>Add to Cart
              </button>
            </div>
          </div>
        </div>

        <div class="mt-5" *ngIf="relatedProducts.length">
          <h4 class="section-title">Related products</h4>
          <div class="row g-3 mt-2">
            <div class="col-6 col-md-4 col-lg-3" *ngFor="let item of relatedProducts">
              <app-product-card [product]="item" (add)="addToCart(item)"></app-product-card>
            </div>
          </div>
        </div>
      </div>
    </section>

    <ng-template #loadingBlock>
      <div class="container py-5">
        <div class="app-surface p-5 text-center">
          <div class="spinner-border text-primary" role="status"></div>
        </div>
      </div>
    </ng-template>
  `
})
export class ProductDetailComponent {
  product?: Product;
  relatedProducts: Product[] = [];
  selectedImage = '';
  quantity = 1;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly productService: ProductService,
    private readonly cartService: CartService,
    private readonly toastService: ToastService
  ) {
    this.route.paramMap
      .pipe(
        map((params) => params.get('id')),
        filter((id): id is string => !!id),
        switchMap((id) => this.productService.getProduct(id))
      )
      .subscribe((product) => {
        this.product = product;
        this.selectedImage = product.imageUrls[0] ?? '';
        this.quantity = 1;
        this.loadRelated(product.category, product.id);
      });
  }

  addToCart(product: Product): void {
    const quantity = Math.max(1, Math.min(this.quantity, product.stock));
    this.cartService.addToCart(product, quantity);
    this.toastService.show({
      title: 'Added to cart',
      message: `${product.title} added to your cart.`,
      variant: 'success'
    });
  }

  private loadRelated(category: string, excludeId: string): void {
    this.productService
      .getProducts({ category, page: 0, size: 4, sortBy: 'rating', direction: 'desc' })
      .subscribe((page) => {
        this.relatedProducts = page.content.filter((item) => item.id !== excludeId).slice(0, 4);
      });
  }
}
