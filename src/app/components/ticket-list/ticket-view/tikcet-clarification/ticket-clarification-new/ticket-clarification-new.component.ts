import { Component, Input, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { TicketClarification } from '../../../../../models/ticket-clarification.model';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { TicketClarificationService } from '../../../../../services/ticket-clarification.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { User } from '../../../../../models/user.model';
import { ResponseApi } from '../../../../../models/response-api.model';

@Component({
  selector: 'app-ticket-clarification-new',
  templateUrl: './ticket-clarification-new.component.html',
  styleUrl: './ticket-clarification-new.component.css'
})
export class TicketClarificationNewComponent implements OnInit{
  @Input() requesterNewClar: string;
  @Input() modalService: NgbModal;
  ticketId: number;
  curUser: string;

  constructor(private route: ActivatedRoute,
    private router: Router,
    private ticketClarificationService: TicketClarificationService){}

  ngOnInit(): void {
    const userData: {
      user: User;
      token: string;
    } = JSON.parse(localStorage.getItem('userData'));
    this.curUser = userData.user.name;
    this.route.params
    .subscribe(
      (params: Params) => {
        this.ticketId = +params['id'];
      }
    );
  }

  submit(form: NgForm) {
    this.ticketClarificationService.getTicketClarifications(0).subscribe((response:ResponseApi) =>{
      const ticketClar = response.result.filter((obj:TicketClarification) => obj.ticketId == this.ticketId && !obj.response);
      let id: number = null;
      let request: string = form.value.request;
      if(ticketClar.length > 0){
        id = ticketClar[ticketClar.length - 1].id;
        request = ticketClar[ticketClar.length - 1].request;
      }
      let ticketClarification = new TicketClarification(id,this.ticketId,request,form.value.response);
      this.ticketClarificationService.createOrUpdate(ticketClarification);
      this.onClose();
    })
  }

  onClose(){
    this.modalService.dismissAll();
  }
}
