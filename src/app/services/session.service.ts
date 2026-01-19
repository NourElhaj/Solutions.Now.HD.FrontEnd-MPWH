// session.service.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SessionService {
  private timeoutId: any;

  constructor() { }

  startSession(timeoutMinutes: number, logoutCallback: () => void): void {
    this.timeoutId = setTimeout(logoutCallback, timeoutMinutes * 60 * 1000);
  }

  resetSession(timeoutMinutes: number, logoutCallback: () => void): void {
    clearTimeout(this.timeoutId);
    this.startSession(timeoutMinutes, logoutCallback);
  }

  endSession(): void {
    clearTimeout(this.timeoutId);
  }
}
