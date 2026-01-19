import { BaseURL } from './helpdesk.api';
import { Ticket } from '../models/ticket.model';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subject } from 'rxjs';
import { Forms } from '../models/forms.model';
import { ResponseApi } from '../models/response-api.model';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class FormsService {
  formsChanged = new Subject<Forms[]>();
  private forms: Forms[];

  constructor(private http: HttpClient,
              public toastr: ToastrService) { }

  getAll(page: number, count: number) {
    return this.http.get(`${BaseURL}/api/Forms/GetForms`).subscribe((responceApi: ResponseApi) =>{
      this.forms = responceApi.result;
      this.formsChanged.next(this.forms.slice());
    });
  }

  getForm(index: number){
    return this.forms.slice()[index];
  }

  createOrUpdate(form: Forms) { 
    return this.http.post(`${BaseURL}/api/Forms/CreateOrUpdateFormCommand`, form).subscribe((responce: any) => {
      this.showSuccess('Success');
      // this.forms.push(responce.Value);
      if (!form.id) {
        this.forms.unshift(responce.Value);
  //      this.formsChanged.next(this.forms.slice());
      }else{
        let indexEditedForm = this.forms.findIndex((obj) => obj.id == form.id);
        this.forms[indexEditedForm] = form;
      }
      this.formsChanged.next(this.forms.slice());
    });
  }

  private showSuccess(message: string) {
    this.toastr.success(message, 'Success');
  }  

  addForm(form:Forms){
    this.forms.push(form);
    this.formsChanged.next(this.forms.slice());
  }
  
  findByParams(page: number, count: number, assignedToMe: boolean, t: Ticket) {
   /* t.number = t.number == null ? 0 : t.number;
    t.title = t.title == '' ? 'uninformed' : t.title;
    t.status = t.status == '' ? 'uninformed' : t.status;
    t.priority = t.priority == '' ? 'uninformed' : t.priority;
    return this.http.get(`${BaseURL}/api/ticket/${page}/${count}/${t.number}/${t.title}/${t.status}/${t.priority}/${assignedToMe}`);
  */}

  findById(id: string) {
    return this.http.get(`${BaseURL}/api/MasterDatas/${id}`);
  }

  delete(index: number) {
    return this.http.delete(`${BaseURL}/api/Forms/Delete?id=${this.forms[index].id}`).subscribe((repsonce: any) => {
      this.showSuccess("Delete");
      this.forms.splice(index,1);
      this.formsChanged.next(this.forms.slice());
    });
  }

  changeStatus(status: string, ticket: Ticket) {
    return this.http.put(`${BaseURL}/api/MasterDatas/${ticket.id}/${status}`, ticket);
  }

  summary() {
    return this.http.get(`${BaseURL}/api/MasterDatas/summary`);
  }
}