import { Component } from '@angular/core';
import { AsyncPipe, CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';
import { CartItem } from '../../core/models/cart.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [AsyncPipe, NgIf, NgFor, CurrencyPipe, RouterLink],
  template: `
    <section class="py-5">
      <div class="container">
        <h2 class="section-title mb-4">Your Cart</h2>

        <div *ngIf="(cartService.items$ | async) as items">
          <div *ngIf="items.length === 0" class="app-surface p-5 text-center">
            <i class="bi bi-cart-x fs-1 text-muted"></i>
            <h5 class="mt-3">Your cart is empty</h5>
            <p class="text-muted">Start shopping to add items to your cart.</p>
          </div>

          <div *ngIf="items.length > 0" class="row g-4">
            <div class="col-12 col-lg-8">
              <div class="app-surface p-3 mb-3" *ngFor="let item of items">
                <div class="d-flex gap-3 align-items-center">
                  <img class="rounded" width="90" height="90" [src]="item.product.imageUrls[0]" [alt]="item.product.title" />
                  <div class="flex-grow-1">
                    <h6 class="fw-semibold">{{ item.product.title }}</h6>
                    <p class="text-muted small">{{ item.product.description }}</p>
                    <div class="d-flex align-items-center gap-2">
                      <button class="btn btn-outline-secondary btn-sm" (click)="update(item.product.id, item.quantity - 1)">-</button>
                      <span>{{ item.quantity }}</span>
                      <button class="btn btn-outline-secondary btn-sm" (click)="update(item.product.id, item.quantity + 1)">+</button>
                    </div>
                  </div>
                  <div class="text-end">
                    <div class="fw-bold">{{ item.product.price * item.quantity | currency }}</div>
                    <button class="btn btn-link text-danger p-0" (click)="remove(item.product.id)">Remove</button>
                  </div>
                </div>
              </div>
            </div>

            <div class="col-12 col-lg-4">
              <div class="app-surface p-4">
                <h5 class="fw-semibold">Summary</h5>
                <div class="d-flex justify-content-between mt-3">
                  <span class="text-muted">Subtotal</span>
                  <span>{{ subtotal(items) | currency }}</span>
                </div>
                <div class="d-flex justify-content-between mt-2">
                  <span class="text-muted">Shipping</span>
                  <span>Free</span>
                </div>
                <hr />
                <div class="d-flex justify-content-between fw-bold">
                  <span>Total</span>
                  <span>{{ subtotal(items) | currency }}</span>
                </div>
                <a routerLink="/" class="btn btn-primary w-100 mt-4">Continue Shopping</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class CartComponent {
  constructor(readonly cartService: CartService, private readonly toastService: ToastService) {}

  update(productId: string, quantity: number): void {
    this.cartService.updateQuantity(productId, quantity);
  }

  remove(productId: string): void {
    this.cartService.remove(productId);
    this.toastService.show({
      title: 'Removed from cart',
      message: 'Item removed from your cart.',
      variant: 'info'
    });
  }

  subtotal(items: CartItem[]): number {
    return items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }
}
