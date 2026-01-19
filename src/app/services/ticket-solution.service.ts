import { BaseURL } from './helpdesk.api';
import { TicketSolution } from '../models/ticket-solution.model';
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Subject, map } from 'rxjs';
import { ResponseApi } from '../models/response-api.model';
import { ToastrService } from 'ngx-toastr';
import { User } from '../models/user.model';
import { ApprovalHistoriesService } from './approval-histories.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class TicketSolutionService {
  pipe(arg0: any) {
    throw new Error('Method not implemented.');
  }
  ticketSolutionsChanged = new Subject<TicketSolution[]>();
  private ticketSolutions: TicketSolution[];

  constructor(private http: HttpClient,
    private approvalHistoriesService: ApprovalHistoriesService,
    private router: Router,
    public toastr: ToastrService) { }

  getAll(page: number, count: number) {
    return this.http.get(`${BaseURL}/api/ticketSolutions/GetticketSolutions`).subscribe((responceApi: ResponseApi) => {
      this.ticketSolutions = responceApi.result;
      this.ticketSolutionsChanged.next(this.ticketSolutions.slice());
    });
  }

  getTicketSolution(id: number) {
    return this.http.get<ResponseApi>(`${BaseURL}/api/ticketSolutions/GetticketSolutions`)
    /*.subscribe((responceApi: ResponseApi) =>{
      tikcet = responceApi.result.find((obj) => obj.id === id);
    })*/
    // return tikcet;
    // return this.ticketSolutions.slice().find((obj) => obj.id === id);
  }

  createOrUpdate(ticketSolution: FormData, url: string = null, idApprovalHistory: number = null) {
    const headers = new HttpHeaders();
    headers.set('Content-Type', 'multipart/form-data');
    return this.http.post(`${BaseURL}/api/ticketSolutions/CreateOrUpdateticketSolutionCommand`, ticketSolution, { headers }).subscribe({
      next: (responce: any) => {    
        // Handle known error: InvalidFileSignature
        if (responce?.IsFailure) {
          this.showError(`Answer creation failed: ${responce.Error || 'Unknown error'}`);
          return;
        }
      
        if (url) {
          this.http.get(url).subscribe({
            next: (responce: any) => {
              this.approvalHistoriesService.getAll(0, 0).subscribe({
                next: (responseApi2: ResponseApi) => {
                  const cur = responseApi2.result.find((obj) => obj.id === idApprovalHistory);
                  if (cur) {
                    cur.actionDate = new Date();
                    cur.status = ticketSolution.get('status');
                    this.approvalHistoriesService.createOrUpdate(cur);
                  }
    
                  this.showSuccess('Success');
                  this.router.navigate(['ticket']);
                },
                error: (err) => {
                  this.showError('Failed to fetch approval histories.');
                }
              });
            },
            error: (err) => {
              this.showError('Failed to retrieve additional data.');
            }
          });
        } else {
          this.showSuccess('Success');
          this.router.navigate(['ticket']);
        }
      },
      error: (err) => {
        this.showError('Failed to create or update the ticket solution.');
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

  findByParams(page: number, count: number, assignedToMe: boolean, t: TicketSolution) {
   /* t.number = t.number == null ? 0 : t.number;
    t.title = t.title == '' ? 'uninformed' : t.title;
    t.status = t.status == '' ? 'uninformed' : t.status;
    t.priority = t.priority == '' ? 'uninformed' : t.priority;
    return this.http.get(`${BaseURL}/api/ticketSolution/${page}/${count}/${t.number}/${t.title}/${t.status}/${t.priority}/${assignedToMe}`);
  */}

  findById(id: string) {
    return this.http.get(`${BaseURL}/api/ticketSolution/${id}`);
  }

  delete(index: number) {
    return this.http.delete(`${BaseURL}/api/ticketSolutions/delete?id=${this.ticketSolutions[index].id}`).subscribe((repsonce: any) => {
      this.showSuccess("Delete");
      this.ticketSolutions.splice(index, 1);
      this.ticketSolutionsChanged.next(this.ticketSolutions.slice());
    });
  }

  changeStatus(status: string, ticketSolution: TicketSolution) {
    return this.http.put(`${BaseURL}/api/ticketSolution/${ticketSolution.id}/${status}`, ticketSolution);
  }

  summary() {
    return this.http.get(`${BaseURL}/api/ticketSolution/summary`);
  }
}