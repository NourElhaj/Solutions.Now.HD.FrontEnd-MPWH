import { Component } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Ticket } from '../../../models/ticket.model';
import { TicketService } from '../../../services/ticket.service';
import { Subscription } from 'rxjs';
import { ResponseApi } from '../../../models/response-api.model';
import { TicketClarificationService } from '../../../services/ticket-clarification.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ApprovalHistoriesService } from '../../../services/approval-histories.service';
import { User } from '../../../models/user.model';
import { TicketSolutionService } from '../../../services/ticket-solution.service';
import { TicketClarification } from '../../../models/ticket-clarification.model';
import { TicketSolution } from '../../../models/ticket-solution.model';
import { BaseURL } from '../../../services/helpdesk.api';
import { TicketAlertService } from '../../../services/ticket-alert.service';
import { TicketAlert } from '../../../models/ticket-alert.model';
import { FileService } from '../../../services/file.service';

@Component({
  selector: 'app-ticket-view',
  templateUrl: './ticket-view.component.html',
  styleUrl: './ticket-view.component.css'
})
export class TicketViewComponent {
  id: number;
  ticket = new Ticket(null, null, null, null, null, null,'', null, null, null, (new Date().toLocaleDateString()), '', '', '', null, null, null, null, '', '', null, '', '','','');
  subscription: Subscription;
  ticketClarification: TicketClarification[] = [];
  ticketSolution: TicketSolution[] = [];
  ticketAlert: TicketAlert[] = [];
  canEdit: boolean;
  canEditLastSolution: boolean;
  curUser: string;
  basedUrl: string;

  constructor(private ticketService: TicketService,
    private ticketClarificationService: TicketClarificationService,
    private ticketSolutionService: TicketSolutionService,
    private ticketAlertService: TicketAlertService,
    private approvalHistoriesService: ApprovalHistoriesService,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private fileService : FileService
) { }

  ngOnInit(): void {
    const userData: {
      user: User;
      token: string;
    } = JSON.parse(localStorage.getItem('userData'));
    this.curUser = userData.user.userName;
    this.basedUrl = BaseURL;
    this.route.params
      .subscribe(
        (params: Params) => {
          this.id = +params['id'];
          this.ticketService.getTicket(this.id).subscribe((responceApi: ResponseApi) => {
            this.ticket = responceApi.result.find((obj) => obj.id === this.id);
          });
          this.ticketClarificationService.getTicketClarifications(this.id).subscribe((responceApi: ResponseApi) => {
            this.ticketClarification = responceApi.result.filter((obj) => obj.ticketId === this.id);
          });
          this.approvalHistoriesService.getAll(0, 0).subscribe((responseApi2: ResponseApi) => {
            const cur = responseApi2.result.filter((obj) => obj.requestSerial === this.id && +obj.requestType === 38
              && obj.actionBy === userData.user.userName && !obj.actionDate); 
            this.ticketSolutionService.getTicketSolution(this.id).subscribe((responceApi: ResponseApi) => {
              this.ticketSolution.push(...responceApi.result.filter((obj) => obj.ticketId === this.id));
              if (cur.length) {
                if (cur[cur.length - 1].step >= 1) {
                  this.canEditLastSolution = true;
                  const solutionCount = this.ticketSolution.length;
                  if(solutionCount > 0 && this.ticketSolution[solutionCount - 1].createdBy === userData.user.id)
                    this.ticketSolution.push(Object.assign({}, this.ticketSolution[solutionCount - 1]));
                  else
                    this.ticketSolution.push(new TicketSolution());
                }else{
                  this.canEdit = true;
                }
              }else{
                this.canEditLastSolution = false;
              }
            });
            this.ticketAlertService.getTicketAlerts(this.id).subscribe((responceApi: ResponseApi) => {
              this.ticketAlert.push(...responceApi.result.filter((obj) => obj.ticketId === this.id));
            });
          });
        }
      );
  }

  downloadFile(filePath: string) {
    debugger;
    if (!filePath) return;
    // Extract file name from path
    const fileName = filePath.substring(filePath.lastIndexOf('/') + 1);

    // Call the backend to get the file securely
    this.fileService.downloadFile(filePath).subscribe({
      next: (data: Blob) => {
        const url = window.URL.createObjectURL(data);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err) => {
        console.error("Download failed", err);
      },
    });
  }

  onTransfer(content) {
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result;
  }
}
