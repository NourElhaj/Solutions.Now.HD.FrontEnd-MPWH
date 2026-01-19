import { BaseURL } from './helpdesk.api';
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { User } from '../models/user.model';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Role } from '../models/role.model';
import { AuthGuardUrlPermission } from '../models/auth-guard-url-permission.model';

@Injectable({
  providedIn: 'root'
})
export class PermissionService {

  constructor(private http: HttpClient,
    private router: Router,
    public toastr: ToastrService) { }
  
  updatePermission(authGuardUrlPermission: AuthGuardUrlPermission) {
    return this.http.post(`${BaseURL}/api/Permissons/UpdatePermissions`, authGuardUrlPermission)
                    .subscribe((reponse: any) => {
                      this.showSuccess("Update");
                    });
  }

  private showSuccess(message: string) {
    this.toastr.success(message, 'Success');
  }
}
