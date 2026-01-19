import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { TicketClarificationService } from '../../../../services/ticket-clarification.service';
import { ActivatedRoute, Params } from '@angular/router';
import { ResponseApi } from '../../../../models/response-api.model';
import { Subscription } from 'rxjs';
import { TicketClarification } from '../../../../models/ticket-clarification.model';

@Component({
  selector: 'app-tikcet-clarification',
  templateUrl: './tikcet-clarification.component.html',
  styleUrl: './tikcet-clarification.component.css'
})
export class TikcetClarificationComponent implements OnInit, OnDestroy {
  @Input() requester: string;
  responseData: any;
  subscription: Subscription;
  ticketId: number;

  constructor(private ticketClarificationService: TicketClarificationService,
              private route: ActivatedRoute,){}

  ngOnInit(): void {
    this.route.params
    .subscribe(
      (params: Params) => {
        this.ticketId = +params['id'];
        this.ticketClarificationService.getAll(0,0);
        this.subscription = this.ticketClarificationService.ticketClarificationsChanged.subscribe((tickets: TicketClarification[]) =>{
          this.responseData = tickets.filter((obj) => obj.ticketId === this.ticketId);
        });
      }
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }  
}
