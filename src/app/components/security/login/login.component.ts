import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { User } from '../../../models/user.model';
import { UserService } from '../../../services/user.service';
import { ResponseApi } from '../../../models/response-api.model';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss','./login.component.css']
})
export class LoginComponent {
  user = new User('','','','');
  isLoading = false;
  error: string = null;

  constructor(
    private userService: UserService,
    private router: Router,
    public toastr: ToastrService,
    private translateService: TranslateService
  ) {
  }

  ngOnInit() {
    this.translateService.setDefaultLang('ar');
  }

  login(form: NgForm) {
    if(!form.valid){
      return;
    }
    this.isLoading = true;
    this.user.userName = form.value.username;
    this.user.password = form.value.password;
    this.userService.login(this.user).subscribe((userAuthentication: ResponseApi) => {
      this.user.id = userAuthentication.result.id;
      this.user.name = userAuthentication.result.userName;
      this.user.role = userAuthentication.result.role;
      this.user.position = userAuthentication.result.position;
      localStorage.setItem('userData', JSON.stringify({
        user : this.user,
        token : userAuthentication.result.token
      }));
      this.router.navigate(['/']);
      this.isLoading = false;
    }, errorMessage => {
      this.showError(errorMessage.error.errorMessage);
      this.isLoading = false;
    });
  }
  

  showError(message: string){
    this.toastr.error(message, 'Error');
  }

}
