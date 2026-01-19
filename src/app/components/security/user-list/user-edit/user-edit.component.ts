import { Component, Input, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MasterData } from '../../../../models/master-data.model';
import { UserService } from '../../../../services/user.service';
import { ResponseApi } from '../../../../models/response-api.model';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { MasterDataService } from '../../../../services/master-data.service';
import { User } from '../../../../models/user.model';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-user-edit',
  templateUrl: './user-edit.component.html',
  styleUrl: './user-edit.component.css'
})
export class UserEditComponent implements OnInit {
  // @Input() modalService: NgbModal;
  @Input() user: User;
  editUser: User;
  roleLU: any[] = [];
  positionLU: MasterData[] = [];

  constructor(private userService: UserService,
              private masterDataService: MasterDataService,
              private router: Router,
              public toastr: ToastrService,
              private modalService: NgbModal ){ }

  ngOnInit(): void {
      if(!this.user)
        this.editUser = new User(null,null,null);
      else
        this.editUser = Object.assign({}, this.user);
      this.userService.findRole().subscribe((responseApi:ResponseApi) =>{
        this.roleLU = responseApi.result.pagedResult
        this.editUser.role = this.roleLU.find((obj) => obj.displayName == this.editUser.role)?.id +''
      });
      this.masterDataService.getAll(0,0).subscribe((responseApi: ResponseApi) =>{
        this.positionLU = responseApi.result.filter((obj) => obj.masterId === 17);
        this.editUser.position = this.positionLU.find((obj) => obj.descAR == this.editUser.position)?.id +'';
      });
  }

  register(form: NgForm) {
    let pass = new FormData();
    for (let key in form.value) {
        if (form.value[key] !== undefined && form.value[key] !== null && form.value[key] !== '') {
            pass.append(key, form.value[key]);
        }
    }
    // Only set the ID if editing an existing user
    if (this.user) {
        pass.set('id', this.user.id);
        // Handle password change
        if (form.value.password) {
            pass.set('password', form.value.password);
        }
    }
    pass.set('profilePicture', this.editUser.profilePicture);
    this.userService.createOrUpdate(pass).subscribe((response: any) => {
      this.showSuccess('Success');

      // Close the modal
      this.onClose();

      // Reload the page after a short delay to ensure the modal closes
      setTimeout(() => {
          window.location.reload();
      }, 1000);  // Adjust the delay if necessary
  });
}


  onFileChange(event){
    this.editUser.profilePicture = event.target.files[0];
  }

  onClose() {
    if (this.modalService) {
      this.modalService.dismissAll();
      console.log("Modal closed successfully.");
    } else {
      console.log("Modal service is not available.");
    }
  }
  

  private showSuccess(message: string) {
    this.toastr.success(message, 'Success');
  }
}
