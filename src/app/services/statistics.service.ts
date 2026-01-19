import { BaseURL } from './helpdesk.api';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class StatisticsService {

  constructor(private http: HttpClient) { }

  getAll() {
    return this.http.get(`${BaseURL}/api/Statistics/GetTasksSummary`);
  }

  
  getDashboard() {
    return this.http.get(`${BaseURL}/api/Statistics/GetDashboard`);
  }
}