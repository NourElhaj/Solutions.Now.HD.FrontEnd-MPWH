import { BaseURL } from './helpdesk.api';
import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { User } from '../models/user.model';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient,
    private router: Router,
    public toastr: ToastrService) { }

  login(user: User) {
    return this.http.post(`${BaseURL}/api/Account/Login`, user);
  }

  createOrUpdate(user: FormData) {
    const headers = new HttpHeaders();
    headers.set('Content-Type', 'multipart/form-data');
    return this.http.post(`${BaseURL}/api/Users/CreateOrUpdateUser`, user, { headers }).pipe(
      catchError(this.handleError)
    );;
  }

  private handleError(error: HttpErrorResponse) {
    console.error('An error occurred:', error.error.message || error.message);
    console.error('Details:', error.error.details || 'No additional details available.');
    return throwError('Something went wrong; please try again later.');
  }

  getAll(page: number, count: number) {
    return this.http.get(`${BaseURL}/api/Users/GetUsers`);
  }

  findById(id: string) {
    return this.http.get(`${BaseURL}/api/user/${id}`);
  }
  findRole() {
    return this.http.get(`${BaseURL}/api/Roles/FindRoles`);
  }

  delete(id: string) {
    return this.http.delete(`${BaseURL}/api/Users/DeleteUser?Id=${id}`);
  }

  private showSuccess(message: string) {
    this.toastr.success(message, 'Success');
  }
}
