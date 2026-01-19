import { BaseURL } from './helpdesk.api';
import { Ticket } from '../models/ticket.model';
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Subject, map } from 'rxjs';
import { ResponseApi } from '../models/response-api.model';
import { ToastrService } from 'ngx-toastr';
import { TicketAlert } from '../models/ticket-alert.model';
import { ApprovalHistoriesService } from './approval-histories.service';
import { User } from '../models/user.model';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class TicketAlertService {
  pipe(arg0: any) {
    throw new Error('Method not implemented.');
  }
  ticketAlertsChanged = new Subject<TicketAlert[]>();
  private ticketAlerts: TicketAlert[];

  constructor(private http: HttpClient,
    private router: Router,
    private approvalHistoriesService: ApprovalHistoriesService,
    public toastr: ToastrService) { }

  getAll(page: number, count: number) {
    return this.http.get(`${BaseURL}/api/ticketAlerts/GetTicketAlerts`).subscribe((responceApi: ResponseApi) => {
      this.ticketAlerts = responceApi.result;
      this.ticketAlertsChanged.next(this.ticketAlerts.slice());
    });
  }

  getTicketAlerts(id: number) {
    return this.http.get<ResponseApi>(`${BaseURL}/api/ticketAlerts/GetTicketAlerts`)
    /*.subscribe((responceApi: ResponseApi) =>{
      tikcet = responceApi.result.find((obj) => obj.id === id);
    })*/
    // return tikcet;
    // return this.ticketAlerts.slice().find((obj) => obj.id === id);
  }

  createOrUpdate(ticketAlert: TicketAlert) {
    return this.http.post(`${BaseURL}/api/TicketAlerts/CreateOrUpdateTicketAlertCommand`, ticketAlert).subscribe((responce: any) => {
      this.showSuccess('Success');
    });
  }

  private showSuccess(message: string) {
    this.toastr.success(message, 'Success');
  }

  findByParams(page: number, count: number, assignedToMe: boolean, t: Ticket) {
   /* t.number = t.number == null ? 0 : t.number;
    t.title = t.title == '' ? 'uninformed' : t.title;
    t.status = t.status == '' ? 'uninformed' : t.status;
    t.priority = t.priority == '' ? 'uninformed' : t.priority;
    return this.http.get(`${BaseURL}/api/ticket/${page}/${count}/${t.number}/${t.title}/${t.status}/${t.priority}/${assignedToMe}`);
  */}

  findById(id: string) {
    return this.http.get(`${BaseURL}/api/ticket/${id}`);
  }

}