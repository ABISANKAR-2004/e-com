import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-skeleton-card',
  standalone: true,
  imports: [NgFor],
  template: `
    <div class="row g-3">
      <div class="col-6 col-md-4 col-lg-3" *ngFor="let item of items">
        <div class="app-surface p-3">
          <div class="skeleton rounded" style="height: 140px;"></div>
          <div class="skeleton rounded mt-3" style="height: 16px;"></div>
          <div class="skeleton rounded mt-2" style="height: 16px; width: 70%;"></div>
          <div class="skeleton rounded mt-4" style="height: 36px;"></div>
        </div>
      </div>
    </div>
  `
})
export class SkeletonCardComponent {
  items = Array.from({ length: 8 });
}

