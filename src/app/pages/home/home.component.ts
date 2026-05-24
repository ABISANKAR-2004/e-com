import { Component } from '@angular/core';
import { AsyncPipe, CurrencyPipe, NgFor, NgIf, NgOptimizedImage } from '@angular/common';
import { BehaviorSubject, combineLatest, switchMap, tap } from 'rxjs';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';
import { SearchService } from '../../core/services/search.service';
import { Product } from '../../core/models/product.model';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { SidebarFiltersComponent } from '../../shared/components/sidebar-filters/sidebar-filters.component';
import { SkeletonCardComponent } from '../../shared/components/skeleton-card/skeleton-card.component';
import { PaginationComponent } from '../../shared/components/pagination/pagination.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    AsyncPipe,
    NgFor,
    NgIf,
    CurrencyPipe,
    NgOptimizedImage,
    ProductCardComponent,
    SidebarFiltersComponent,
    SkeletonCardComponent,
    PaginationComponent
  ],
  template: `
    <section class="py-5">
      <div class="container">
        <div class="app-surface p-4 p-lg-5 d-flex flex-column flex-lg-row align-items-center gap-4">
          <div>
            <span class="badge bg-primary-subtle text-primary mb-3">New Season</span>
            <h1 class="display-5 fw-bold">Upgrade your everyday essentials</h1>
            <p class="text-muted">Shop premium picks inspired by Amazon, Flipkart, and Myntra.</p>
            <div class="d-flex gap-2 mt-4">
              <button class="btn btn-primary">Shop Now</button>
              <button class="btn btn-outline-secondary">View Categories</button>
            </div>
          </div>
          <div class="flex-grow-1 text-center">
            <img
              class="img-fluid"
              ngSrc="https://images.pexels.com/photos/5632381/pexels-photo-5632381.jpeg"
              alt="Hero"
              width="600"
              height="900"
              priority
            />
          </div>
        </div>
      </div>
    </section>

    <section class="py-4">
      <div class="container">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h3 class="section-title">Featured Products</h3>
        </div>
        <div *ngIf="loading; else featured">
          <app-skeleton-card></app-skeleton-card>
        </div>
        <ng-template #featured>
          <div class="row g-3">
            <div class="col-6 col-md-4 col-lg-3" *ngFor="let product of featuredProducts">
              <app-product-card [product]="product" (add)="addToCart($event)"></app-product-card>
            </div>
          </div>
        </ng-template>
      </div>
    </section>

    <section class="py-4">
      <div class="container">
        <h3 class="section-title mb-3">Trending Now</h3>
        <div class="row g-3">
          <div class="col-12 col-md-6 col-lg-4" *ngFor="let product of trendingProducts">
            <div class="app-surface p-3 h-100 card-hover">
              <div class="d-flex gap-3">
                <img class="rounded" width="96" height="96" [src]="product.imageUrls[0]" [alt]="product.title" />
                <div>
                  <h6 class="fw-semibold">{{ product.title }}</h6>
                  <p class="text-muted small">{{ product.description }}</p>
                  <span class="fw-bold">{{ product.price | currency }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-4">
      <div class="container">
        <h3 class="section-title mb-3">Product Categories</h3>
        <div class="row g-3">
          <div class="col-6 col-md-3" *ngFor="let category of categories">
            <div class="app-surface p-3 text-center card-hover">
              <i class="bi bi-grid text-primary fs-3"></i>
              <div class="mt-2">{{ category }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-4">
      <div class="container">
        <div class="row g-4">
          <div class="col-12 col-lg-3">
            <app-sidebar-filters
              [categories]="categories"
              [category]="(searchService.category$ | async) ?? ''"
              (filterChange)="setCategory($event)"
              [sort]="(sort$ | async) ?? 'createdAt:desc'"
              (sortChange)="setSort($event)"
            ></app-sidebar-filters>
          </div>
          <div class="col-12 col-lg-9">
            <div class="row g-3" *ngIf="!loading; else loadingBlock">
              <div class="col-6 col-md-4" *ngFor="let product of products">
                <app-product-card [product]="product" (add)="addToCart($event)"></app-product-card>
              </div>
            </div>
            <ng-template #loadingBlock>
              <app-skeleton-card></app-skeleton-card>
            </ng-template>

            <app-pagination
              [page]="(page$ | async) ?? 0"
              [totalPages]="totalPages"
              (pageChange)="setPage($event)"
            ></app-pagination>
          </div>
        </div>
      </div>
    </section>
  `
})
export class HomeComponent {
  private readonly pageSize = 8;
  private readonly sortSubject = new BehaviorSubject<string>('createdAt:desc');
  private readonly pageSubject = new BehaviorSubject<number>(0);

  loading = true;
  products: Product[] = [];
  featuredProducts: Product[] = [];
  trendingProducts: Product[] = [];
  categories: string[] = [];
  totalPages = 0;

  readonly sort$ = this.sortSubject.asObservable();
  readonly page$ = this.pageSubject.asObservable();

  constructor(
    private readonly productService: ProductService,
    private readonly cartService: CartService,
    private readonly toastService: ToastService,
    readonly searchService: SearchService
  ) {
    combineLatest([
      this.searchService.query$,
      this.searchService.category$,
      this.sortSubject,
      this.pageSubject
    ])
      .pipe(
        tap(() => (this.loading = true)),
        switchMap(([search, category, sort, page]) => {
          const [sortBy, direction] = sort.split(':');
          return this.productService.getProducts({
            search,
            category,
            page,
            size: this.pageSize,
            sortBy,
            direction
          });
        }),
        tap(() => (this.loading = false))
      )
      .subscribe((pageData) => {
        this.products = pageData.content;
        this.featuredProducts = pageData.content.slice(0, 4);
        this.trendingProducts = pageData.content.slice(0, 3);
        this.categories = Array.from(new Set(pageData.content.map((item) => item.category)));
        this.totalPages = pageData.totalPages;
      });
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product, 1);
    this.toastService.show({
      title: 'Added to cart',
      message: `${product.title} added to your cart.`,
      variant: 'success'
    });
  }

  setCategory(category: string): void {
    this.searchService.setCategory(category);
    this.pageSubject.next(0);
  }

  setSort(sort: string): void {
    this.sortSubject.next(sort);
  }

  setPage(page: number): void {
    this.pageSubject.next(page);
  }
}
