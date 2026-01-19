import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MasterDataService } from '../../services/master-data.service';
import { MasterData } from '../../models/master-data.model';
import { ResponseApi } from '../../models/response-api.model';
import { FormsService } from '../../services/forms.service';
import { Subscription } from 'rxjs';
import { Forms } from '../../models/forms.model';
import { User } from '../../models/user.model';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../../services/user.service';
import { SweetalertCustomService } from '../../services/sweetalert-custom.service';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent implements OnInit, OnDestroy {
  masterDataList: MasterData[] = [];
  organizationLU: any[] = [];
  formForm: FormGroup;
  subscription: Subscription;
  forms: Forms[];
  usersList: User[];
  responseData: any = [];
  private userData: {
    user: User;
    token: string;
  } = JSON.parse(localStorage.getItem('userData'));

  constructor(private fromsService: FormsService,
    private router: Router,
    private masterDataService: MasterDataService,
    public toastr: ToastrService,
    public userService: UserService,
    private sweetalertCustomService: SweetalertCustomService
    ) {
  }

  ngOnInit() {
    this.masterDataService.getAll(0, 0).subscribe((responseApi: ResponseApi) => {
      this.masterDataList = responseApi.result;
      this.userService.getAll(0, 0).subscribe((responseApi2: ResponseApi) => {
        this.usersList = <User[]>responseApi2.result.pagedResult;
        this.fromsService.getAll(0, 0);
        this.subscription = this.fromsService.formsChanged.subscribe((froms: Forms[]) => {
          this.responseData = froms.slice();
          this.organizationLU = this.masterDataList.filter((obj) => obj.masterId === 1 );
          this.organizationLU.forEach(element => {
            if(!this.responseData.some(x => x.name == element.id 
                                        || x.name == element.descAR
                                        || x.name == element.descEN)){
              element.flag = true;
            }else{
              element.flag = false;
            }
          });
          let forms = new FormArray([]);
          this.responseData.forEach(element => {
            const val = this.organizationLU.find(x => x.id === +element.name);
            if (val)
              element.name = val.descAR;
            const userr = this.usersList.find(x => x.id === element.applicationUserId);
            if(userr)
              element.applicationUserId = userr.userName;
            forms.push(
              new FormGroup({
                'name': new FormControl(element.name,Validators.required),
                'currnetName': new FormControl(element.name),
                'description': new FormControl(element.description,Validators.required),
                'userName': new FormControl(element.applicationUserId),
                'mode': new FormControl(2)
              })
            );
          })
          this.formForm = new FormGroup({
            'forms': forms
          });
        });
      });
    });
    let forms = new FormArray([]);
    this.formForm = new FormGroup({
      'forms': forms
    });
  }

  onAddForm() {
    (<FormArray>this.formForm.get('forms')).insert(0,
      new FormGroup({
        'name': new FormControl(null,Validators.required),
        'currnetName': new FormControl(null),
        'description': new FormControl(null,Validators.required),
        'userName': new FormControl(null),
        'mode': new FormControl(1)
      })
    );
  }
  
  onSubmit(index: number) {
    this.controls[index].get('mode').setValue(2);
    if(!this.controls[index].valid){
      this.onRemoveForm(index);
      return;
    }
    this.fromsService.createOrUpdate({
      id: null,
      name: +this.controls[index].get('name').getRawValue(),
      description: this.controls[index].get('description').getRawValue(),
      applicationUserId: this.controls[index].get('userName').getRawValue(),
    });
  }

  onEditForm(index: number) {
    this.controls[index].get('mode').setValue(3);
  }

  onUpdate(index: number) {
    this.controls[index].get('mode').setValue(2); 
    let name = this.controls[index].get('name').getRawValue();
    const val = this.organizationLU.find(x => x.descAR === name);
    if(val)
      name = val.id;
    let userName = this.controls[index].get('userName').getRawValue();
    const userr = this.usersList.find(x => x.userName === userName);
    if(userr)
      userName = userr.id;

    this.fromsService.createOrUpdate({
      id: this.responseData[index].id,
      name: name,
      description: this.controls[index].get('description').getRawValue(),
      applicationUserId: userName,
    })
  }

  onCancelEdit(index: number) {
    this.controls[index].get('mode').setValue(2);
    this.controls[index].get('description').setValue(this.responseData[index].description);
    this.controls[index].get('name').setValue(this.responseData[index].name);
    this.controls[index].get('userName').setValue(this.responseData[index].applicationUserId);
  }

  async onDeleteForm(index: number) {
    const confirmed = await this.sweetalertCustomService.onDelete();
    if(confirmed){
    this.onRemoveForm(index);
    this.fromsService.delete(index);
  }
}

  onRemoveForm(index: number) {
    (<FormArray>this.formForm.get('forms')).removeAt(index);
  }

  get controls() {
    return (<FormArray>this.formForm.get('forms')).controls;
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}

