import { Component, Input, OnInit } from '@angular/core';
import { Role } from '../../../../models/role.model';
import { RoleService } from '../../../../services/role.service';
import { ResponseApi } from '../../../../models/response-api.model';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-role-list',
  templateUrl: './role-list.component.html',
  styleUrl: './role-list.component.css'
})
export class RoleListComponent implements OnInit {
  roles: Role[]

  constructor(private roleSerives: RoleService,
    private modalService: NgbModal){}

  ngOnInit(): void {
    this.roleSerives.getAll(0,0).subscribe((responseApi: ResponseApi) => {
      this.roles = responseApi.result.pagedResult;
    }); 
  }

  onNewRole(content){
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result;
  }
}
