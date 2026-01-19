import { BaseURL } from './helpdesk.api';
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { User } from '../models/user.model';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Role } from '../models/role.model';

@Injectable({
  providedIn: 'root'
})
export class RoleService {

  constructor(private http: HttpClient,
    private router: Router,
    public toastr: ToastrService) { }

  createOrUpdate(role: Role) {
    return this.http.post(`${BaseURL}/api/Roles/CreateOrUpdateRole`, role);
  }

  getAll(page: number, count: number) {
    return this.http.get(`${BaseURL}/api/Roles/FindRoles`);
  }

  findById(id: string) {
    return this.http.get(`${BaseURL}/api/user/${id}`);
  }

  delete(id: string) {
    return this.http.delete(`${BaseURL}/api/Roles/DeleteRole?Id=${id}`).subscribe((response : any) => {
      this.showSuccess('Delete');
      let currentUrl = this.router.url;
      this.router.routeReuseStrategy.shouldReuseRoute = () => false;
      this.router.onSameUrlNavigation = 'reload';
      this.router.navigate([currentUrl]);
    });
  }

  private showSuccess(message: string) {
    this.toastr.success(message, 'Success');
  }
}
