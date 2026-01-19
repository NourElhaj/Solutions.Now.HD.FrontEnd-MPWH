import { Component, Input, OnInit } from '@angular/core';
import { TicketAlert } from '../../../models/ticket-alert.model';
import { ActivatedRoute, Params } from '@angular/router';
import { TicketAlertService } from '../../../services/ticket-alert.service';
import { Subscription } from 'rxjs';
import { ResponseApi } from '../../../models/response-api.model';
import { MasterDataService } from '../../../services/master-data.service';
import { MasterData } from '../../../models/master-data.model';

@Component({
  selector: 'app-ticket-alert',
  templateUrl: './ticket-alert.component.html',
  styleUrl: './ticket-alert.component.css'
})
export class TicketAlertComponent implements OnInit {
  @Input() requester: string;
  responseData: any;
  subscription: Subscription;
  ticketId: number;
  organizationLU: MasterData[] = [];

  constructor(private ticketAlertService: TicketAlertService,
              private route: ActivatedRoute,
              private masterDataService: MasterDataService){}

  ngOnInit(): void {
    this.route.params
    .subscribe(
      (params: Params) => {
        this.ticketId = +params['id'];
        this.ticketAlertService.getAll(0,0);
        this.subscription = this.ticketAlertService.ticketAlertsChanged.subscribe((tickets: TicketAlert[]) =>{
          this.responseData = tickets.filter((obj) => obj.ticketId === this.ticketId);
          this.masterDataService.getAll(0, 0).subscribe((responseApi: ResponseApi) => {
            this.organizationLU = responseApi.result.filter((obj) => obj.masterId === 12);
            this.responseData.forEach(element => {
              element.organization = this.organizationLU.find((obj) => obj.id === element.organization).descAR;
            });
          });
        });
      }
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }  
}
