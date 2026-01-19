import { BaseURL } from './helpdesk.api';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthGuardService {

  constructor(private http: HttpClient) { }

  getAll() {
    return this.http.get(`${BaseURL}/api/AuthGuard/GetUrls`);
  }

  
  getAllAuthGuard(role: string) {
    return this.http.get(`${BaseURL}/api/AuthGuard/GetAllAuthGuard?Role=`+role);
  }
}
