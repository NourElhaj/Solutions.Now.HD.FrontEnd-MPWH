import { Component, Input } from '@angular/core';
import { Role } from '../../../../../models/role.model';
import { RoleService } from '../../../../../services/role.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SweetalertCustomService } from '../../../../../services/sweetalert-custom.service';

@Component({
  selector: 'app-role-item',
  templateUrl: './role-item.component.html',
  styleUrl: './role-item.component.css',
})
export class RoleItemComponent {
  @Input() role: Role;
  @Input() index: number;
  @Input() roleSerivce: RoleService;

  constructor(
    private modalService: NgbModal,
    private sweetalertCustomService: SweetalertCustomService
  ) {}

  onEditRole(content) {
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' })
      .result;
  }

  async onDeleteRole() {
    const confirmed = await this.sweetalertCustomService.onDelete();
    if (confirmed) {
      this.roleSerivce.delete(this.role.id);
    }
  }
}
