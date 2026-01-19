import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class DirectionService {
  // BehaviorSubject will hold the current state of the direction and language
  private directionSource = new BehaviorSubject<'ltr' | 'rtl'>('rtl');
  private languageSource = new BehaviorSubject<'ar' | 'en'>('ar');

  // Expose the current direction and language as observables that components can subscribe to
  currentDirection = this.directionSource.asObservable();
  currentLanguage = this.languageSource.asObservable();

  constructor() { }

  // Method to set the direction explicitly
  setDirection(direction: 'ltr' | 'rtl'): void {
    this.directionSource.next(direction);
    this.setLanguage(direction === 'ltr' ? 'en' : 'ar');
  }

  // Method to toggle the direction
  toggleDirection(): void {
    const newDirection = this.directionSource.getValue() === 'ltr' ? 'rtl' : 'ltr';
    this.directionSource.next(newDirection);
    this.setLanguage(newDirection === 'ltr' ? 'en' : 'ar');
  }

  // Method to set the language explicitly
  private setLanguage(language: 'ar' | 'en'): void {
    this.languageSource.next(language);
  }
}