import { BaseURL } from './helpdesk.api';
import { Ticket } from '../models/ticket.model';
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Subject, map } from 'rxjs';
import { ResponseApi } from '../models/response-api.model';
import { ToastrService } from 'ngx-toastr';
import { TicketClarification } from '../models/ticket-clarification.model';
import { ApprovalHistoriesService } from './approval-histories.service';
import { User } from '../models/user.model';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class TicketClarificationService {
  pipe(arg0: any) {
    throw new Error('Method not implemented.');
  }
  ticketClarificationsChanged = new Subject<TicketClarification[]>();
  private ticketClarifications: TicketClarification[];

  constructor(private http: HttpClient,
    private router: Router,
    private approvalHistoriesService: ApprovalHistoriesService,
    public toastr: ToastrService) { }

  getAll(page: number, count: number) {
    return this.http.get(`${BaseURL}/api/ticketclarifications/GetTicketclarifications`).subscribe((responceApi: ResponseApi) => {
      this.ticketClarifications = responceApi.result;
      this.ticketClarificationsChanged.next(this.ticketClarifications.slice());
    });
  }

  getTicketClarifications(id: number) {
    return this.http.get<ResponseApi>(`${BaseURL}/api/ticketClarifications/GetTicketclarifications`)
    /*.subscribe((responceApi: ResponseApi) =>{
      tikcet = responceApi.result.find((obj) => obj.id === id);
    })*/
    // return tikcet;
    // return this.ticketClarifications.slice().find((obj) => obj.id === id);
  }

  createOrUpdate(ticketClarification: TicketClarification) {
    return this.http.post(`${BaseURL}/api/TicketClarifications/CreateOrUpdateTicketClarificationCommand`, ticketClarification).subscribe((responce: any) => {
      this.showSuccess('Success');
      const userData: {
        user: User;
        token: string;
      } = JSON.parse(localStorage.getItem('userData'));
      this.approvalHistoriesService.getAll(0, 0).subscribe((responseApi2: ResponseApi) => {
        const cur = responseApi2.result.find((obj) => obj.requestSerial === ticketClarification.ticketId && +obj.requestType === 38
          && obj.actionBy === userData.user.userName  && !obj.actionDate);
        let urls: any = JSON.parse(cur.url);
        this.http.get(ticketClarification.id?urls.Accept:urls.RequestForClarification).subscribe((responce) =>{
          cur.actionDate = new Date();
          if(!!ticketClarification.id){
            cur.status = 65;
          }else{
            cur.status = 63;
          }
          this.approvalHistoriesService.createOrUpdate(cur)
          this.router.navigate(['ticket'])
        });
      });
      this.ticketClarificationsChanged.next(this.ticketClarifications.slice());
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