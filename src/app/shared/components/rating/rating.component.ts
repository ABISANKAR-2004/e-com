import { Component, Input } from '@angular/core';
import { NgFor, NgClass } from '@angular/common';

@Component({
  selector: 'app-rating',
  standalone: true,
  imports: [NgFor, NgClass],
  template: `
    <span class="text-warning">
      <i
        class="bi"
        *ngFor="let star of stars"
        [ngClass]="star <= rating ? 'bi-star-fill' : 'bi-star'"
      ></i>
    </span>
    <span class="text-muted small ms-1">({{ rating.toFixed(1) }})</span>
  `
})
export class RatingComponent {
  @Input() rating = 0;
  stars = [1, 2, 3, 4, 5];
}
