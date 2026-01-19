import { BaseURL } from './helpdesk.api';
import { Ticket } from '../models/ticket.model';
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Subject, map } from 'rxjs';
import { ResponseApi } from '../models/response-api.model';
import { ToastrService } from 'ngx-toastr';
import { User } from '../models/user.model';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  pipe(arg0: any) {
    throw new Error('Method not implemented.');
  }
  ticketsChanged = new Subject<Ticket[]>();
  private tickets: Ticket[];

  constructor(private http: HttpClient,
    private router: Router,
    public toastr: ToastrService) { }

  getAll(page: number, count: number) {
    return this.http.get(`${BaseURL}/api/tickets/GetTickets`).subscribe((responceApi: ResponseApi) => {
      this.tickets = responceApi.result;
      this.ticketsChanged.next(this.tickets.slice());
    });
  }

  getTickets() {
    return this.tickets.slice();
  }

  // getFilterTicket(filter: string = ""){
  //   return this.http.get(`${BaseURL}/api/tickets/GetTickets`).subscribe((responceApi: ResponseApi) => {
  //     this.tickets = responceApi.result.filter(ticket => 
  //       ticket.itemNumber.toString().includes(filter)
  //     );
  //     this.ticketsChanged.next(this.tickets.slice());
  //   });
  // }

  getCountTicket() {
    return this.http.get<any>(`${BaseURL}/api/tickets/GetCountTickets`)
  }

  getTicket(id: number) {
    let tikcet: Ticket;
    return this.http.get<ResponseApi>(`${BaseURL}/api/tickets/GetTickets`)
    /*.subscribe((responceApi: ResponseApi) =>{
      tikcet = responceApi.result.find((obj) => obj.id === id);
    })*/
    // return tikcet;
    // return this.tickets.slice().find((obj) => obj.id === id);
  }

  createOrUpdate(ticket: FormData, index: number = -1) {
    const headers = new HttpHeaders();
    headers.set('Content-Type', 'multipart/form-data');
    return this.http.post(`${BaseURL}/api/Tickets/CreateOrUpdateTicketCommand`, ticket, { headers }).subscribe({
      next: (responce: any) => {
          if (responce.IsSuccess) {
          this.showSuccess('Success');
          const headers2 = new HttpHeaders().append('Access-Control-Allow-Origin', '*');
          const userData: {
            user: User;
            token: string;
          } = JSON.parse(localStorage.getItem('userData'));
    
          this.http.get(`http://localhost:54321/api/Workflows/Request/RequestTicket/${responce.Value.id}/${userData.user.userName}`, { headers: headers2 })
            .subscribe({
              next: (workflowRes) => {
                this.router.navigate(['ticket']);
              },
              error: (err) => {
                this.showError('Failed to complete workflow request.');
              }
            });
    
        } else {
          // Logical failure (e.g., InvalidFileSignature)
          this.showError(`Ticket creation failed: ${responce.Error || 'Unknown error'}`);
        }
      },
      error: (err) => {
        this.showError('Failed to create ticket or invalid file format.');
      }
    }); 
  }

  private showSuccess(message: string) {
    this.toastr.success(message, 'Success');
  }
  private showError(message: string): void {
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: message,
      confirmButtonText: 'OK'
    }).then((result) => {
      if (result.isConfirmed) {
        location.reload(); // Refresh the page
      }
    });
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

  delete(index: number) {
    return this.http.delete(`${BaseURL}/api/tickets/delete?id=${this.tickets[index].id}`).subscribe((repsonce: any) => {
      this.showSuccess("Delete");
      this.tickets.splice(index, 1);
      this.ticketsChanged.next(this.tickets.slice());
    });
  }

  changeStatus(status: string, ticket: Ticket) {
    return this.http.put(`${BaseURL}/api/ticket/${ticket.id}/${status}`, ticket);
  }

  summary() {
    return this.http.get(`${BaseURL}/api/ticket/summary`);
  }
}