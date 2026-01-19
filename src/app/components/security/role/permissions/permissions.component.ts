import { Component, Input, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup } from '@angular/forms';
import { AuthGuardService } from '../../../../services/auth-guard.service';
import { ResponseApi } from '../../../../models/response-api.model';
import { AuthGuardUrl } from '../../../../models/auth-guard-url.model';
import { Role } from '../../../../models/role.model';
import { ActivatedRoute, Params } from '@angular/router';
import { AuthGuardUrlPermission } from '../../../../models/auth-guard-url-permission.model';
import { PermissionService } from '../../../../services/permission.service';

@Component({
  selector: 'app-permissions',
  templateUrl: './permissions.component.html',
  styleUrl: './permissions.component.css'
})
export class PermissionsComponent implements OnInit {
  authGuardUrls: AuthGuardUrl[];
  authGuardUrlsByRole: any[];
  formForm: FormGroup;
  roleName: string;
  permissionId: string;

  constructor(private route: ActivatedRoute,
    private authGuardSerivce: AuthGuardService,
    private permissionService: PermissionService) { }

  ngOnInit(): void {
    this.route.params.subscribe(
      (params: Params) => {
        this.roleName = params['role'];
        if (this.roleName) {
          this.authGuardSerivce.getAll().subscribe((responseApi: ResponseApi) => {
            this.authGuardUrls = responseApi.result;
            this.authGuardSerivce.getAllAuthGuard(this.roleName).subscribe((responseApi2: ResponseApi) => {
              this.authGuardUrlsByRole = responseApi2.result;
              let forms = new FormArray([]);
              this.authGuardUrls.forEach((element: AuthGuardUrl) => {
                forms.push(
                  new FormGroup({
                    'id': new FormControl(element.id),
                    'screen': new FormControl(element.url),
                    'access': new FormControl(this.authGuardUrlsByRole.some((obj) => obj.urlId === element.id)),
                  })
                );
              })

              this.formForm = new FormGroup({
                'forms': forms
              });
            })
          })
        }
      }
    )
    let forms = new FormArray([]);
    this.formForm = new FormGroup({
      'forms': forms
    });
  }

  onUpdatePermission(){
    let urls : string[] = [];
    this.controls.forEach(element => {
      if(element.value.access)
        urls.push(element.value.id)
    });
    let authGuardUrlPermission = new AuthGuardUrlPermission();
    authGuardUrlPermission.permissionId = this.authGuardUrlsByRole[0]?.permissionId;
    authGuardUrlPermission.authGuardUrlIds = urls;
    this.permissionService.updatePermission(authGuardUrlPermission)
  }

  get controls() {
    return (<FormArray>this.formForm.get('forms')).controls;
  }
}
