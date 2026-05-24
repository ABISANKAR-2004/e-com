import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-sidebar-filters',
  standalone: true,
  imports: [FormsModule, NgFor],
  template: `
    <div class="app-surface p-3">
      <h6 class="fw-semibold">Filters</h6>
      <div class="mb-3">
        <label class="form-label">Category</label>
        <select class="form-select" [(ngModel)]="category" (ngModelChange)="filterChange.emit(category)">
          <option value="">All</option>
          <option *ngFor="let item of categories" [value]="item">{{ item }}</option>
        </select>
      </div>
      <div class="mb-3">
        <label class="form-label">Sort by</label>
        <select class="form-select" [(ngModel)]="sort" (ngModelChange)="sortChange.emit(sort)">
          <option value="createdAt:desc">Newest</option>
          <option value="price:asc">Price: Low to High</option>
          <option value="price:desc">Price: High to Low</option>
          <option value="rating:desc">Top Rated</option>
        </select>
      </div>
    </div>
  `
})
export class SidebarFiltersComponent {
  @Input() categories: string[] = [];
  @Output() filterChange = new EventEmitter<string>();
  @Output() sortChange = new EventEmitter<string>();

  private _category = '';
  private _sort = 'createdAt:desc';

  @Input()
  set category(value: string | null) {
    this._category = value ?? '';
  }

  get category(): string {
    return this._category;
  }

  @Input()
  set sort(value: string | null) {
    this._sort = value ?? 'createdAt:desc';
  }

  get sort(): string {
    return this._sort;
  }
}
