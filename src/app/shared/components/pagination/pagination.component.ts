import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [NgFor, NgIf],
  template: `
    <nav class="d-flex justify-content-center" *ngIf="totalPages > 1">
      <ul class="pagination">
        <li class="page-item" [class.disabled]="page === 0">
          <button class="page-link" (click)="change(page - 1)">Prev</button>
        </li>
        <li class="page-item" *ngFor="let item of pages" [class.active]="item === page">
          <button class="page-link" (click)="change(item)">{{ item + 1 }}</button>
        </li>
        <li class="page-item" [class.disabled]="page === totalPages - 1">
          <button class="page-link" (click)="change(page + 1)">Next</button>
        </li>
      </ul>
    </nav>
  `
})
export class PaginationComponent {
  @Input() page = 0;
  @Input() totalPages = 0;
  @Output() pageChange = new EventEmitter<number>();

  get pages(): number[] {
    return Array.from({ length: this.totalPages }).map((_, index) => index);
  }

  change(next: number): void {
    if (next < 0 || next >= this.totalPages) {
      return;
    }
    this.pageChange.emit(next);
  }
}
