import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SearchService {
  private readonly querySubject = new BehaviorSubject<string>('');
  private readonly categorySubject = new BehaviorSubject<string>('');
  readonly query$ = this.querySubject.asObservable();
  readonly category$ = this.categorySubject.asObservable();

  setQuery(query: string): void {
    this.querySubject.next(query);
  }

  setCategory(category: string): void {
    this.categorySubject.next(category);
  }
}
