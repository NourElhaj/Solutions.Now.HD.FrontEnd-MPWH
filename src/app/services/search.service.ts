import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  private searchSubject = new BehaviorSubject<string>('');
  currentSearchTerm$ = this.searchSubject.asObservable();

  constructor() { }

  setSearchTerm(term: string) {
    this.searchSubject.next(term);
  }

  getSearchTerm(): string {
    return this.searchSubject.getValue();
  }

  clearSearchTerm() {
    this.searchSubject.next('');
  }
}
