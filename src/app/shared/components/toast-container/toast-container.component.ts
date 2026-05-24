import { Component } from '@angular/core';
import { AsyncPipe, NgFor, NgClass } from '@angular/common';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [NgFor, AsyncPipe, NgClass],
  template: `
    <div class="toast-container position-fixed top-0 end-0 p-3" style="z-index: 1080;">
      <div
        class="toast show mb-2"
        *ngFor="let toast of toastService.toasts$ | async"
        [ngClass]="'text-bg-' + toast.variant"
      >
        <div class="toast-header">
          <strong class="me-auto">{{ toast.title }}</strong>
          <button type="button" class="btn-close" (click)="toastService.dismiss(toast.id)"></button>
        </div>
        <div class="toast-body">{{ toast.message }}</div>
      </div>
    </div>
  `
})
export class ToastContainerComponent {
  constructor(readonly toastService: ToastService) {}
}
