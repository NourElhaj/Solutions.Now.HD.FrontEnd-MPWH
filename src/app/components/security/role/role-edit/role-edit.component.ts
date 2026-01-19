import { Component, Input, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Role } from '../../../../models/role.model';
import { ToastrService } from 'ngx-toastr';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { RoleService } from '../../../../services/role.service';

@Component({
  selector: 'app-role-edit',
  templateUrl: './role-edit.component.html',
  styleUrl: './role-edit.component.css'
})
export class RoleEditComponent implements OnInit {
  @Input() modalService: NgbModal;
  @Input() role: Role;
  editRole: Role;

  constructor(private roleService: RoleService,
    private router: Router,
    public toastr: ToastrService) { }

  ngOnInit(): void {
    if (!this.role)
      this.editRole = new Role(null, null, null);
    else
      this.editRole = Object.assign({}, this.role);
  }

  register(form: NgForm) {
    this.roleService.createOrUpdate(this.editRole).subscribe((responce: any) => {
      this.showSuccess('Success');
      this.onClose();
      let currentUrl = this.router.url;
      this.router.routeReuseStrategy.shouldReuseRoute = () => false;
      this.router.onSameUrlNavigation = 'reload';
      this.router.navigate([currentUrl]);
    });
  }

  onClose() {
    this.modalService.dismissAll();
  }

  private showSuccess(message: string) {
    this.toastr.success(message, 'Success');
  }
}
