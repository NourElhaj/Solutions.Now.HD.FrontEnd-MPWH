import { ActivatedRoute, Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ResponseApi } from '../../../models/response-api.model';
import { Ticket } from '../../../models/ticket.model';
import { TicketService } from '../../../services/ticket.service';
import { MasterDataService } from '../../../services/master-data.service';
import { MasterData } from '../../../models/master-data.model';
import { FormsService } from '../../../services/forms.service';
import { Subscription, map } from 'rxjs';
import { Forms } from '../../../models/forms.model';

@Component({              
  selector: 'app-ticket-new',
  templateUrl: './ticket-new.component.html',
  styleUrls: ['./ticket-new.component.css']
})
export class TicketNewComponent implements OnInit, OnDestroy {
  masterDataList: MasterData[] = [];
  organizationLU: MasterData[] = [];
  categoryLU: MasterData[] = [];
  categoryDetailsLU: MasterData[] = [];
  operationNameLU: MasterData[] = [];
  formsLU: MasterData[];
  repateLU: MasterData[] = [];
  criticalRateLU: MasterData[] = [];
  priorityLU: MasterData[] = [];
  effectLU: MasterData[] = [];
  status: string;
  forms: any[];
  @ViewChild(NgForm) 
  form: NgForm;
  subscription: Subscription;
  subscriptionTicket: Subscription;
  ticket = new Ticket(null,null,null,null,null,null,'',null,null,null,(new Date().toLocaleDateString()),'','', '', null, null, null, null, '', '', null, '', '','');
  message: {};
  classCss: {};
  isTechnicalProblem: boolean = false;
  isOther: boolean = false;
  canAdd: boolean = true;
  
  constructor(
    private ticketService: TicketService,
    private router: Router,
    private route: ActivatedRoute,
    private masterDataService: MasterDataService,
    private formsService: FormsService
  ) {}

  ngOnInit() {    
    this.masterDataService.getAll(0,0).subscribe((responseApi: ResponseApi) =>{
      this.masterDataList = responseApi.result;
      this.formsLU = this.masterDataList.filter((obj) => obj.masterId === 1);
      this.organizationLU = this.masterDataList.filter((obj) => obj.masterId === 2);
      this.categoryLU = this.masterDataList.filter((obj) => obj.masterId === 3);
      this.categoryDetailsLU = this.masterDataList.filter((obj) => obj.masterId === 4);
      this.operationNameLU = this.masterDataList.filter((obj) => obj.masterId === 5);
      this.repateLU = this.masterDataList.filter((obj) => obj.masterId === 6);
      this.criticalRateLU = this.masterDataList.filter((obj) => obj.masterId === 7);
      this.priorityLU = this.masterDataList.filter((obj) => obj.masterId === 9);
      this.effectLU = this.masterDataList.filter((obj) => obj.masterId === 10);
      this.status = this.masterDataList.find((obj) => obj.id == 20).descAR;

      this.formsService.getAll(0,0);
      this.subscription = this.formsService.formsChanged.subscribe((forms: Forms[]) =>{
        this.forms = forms;
        this.forms.forEach(element => {
          const val = this.formsLU.find(x => x.id == element.name);
          if(val)
            element.name = val.descAR;
        })
      });
    });

    // this.subscriptionTicket = this.ticketService.ticketsChanged.pipe(
    //   map(tickets => tickets.length)
    // ).subscribe(length => {
    //   this.ticket.itemNumber = length + 1;
    // });    
    this.ticketService.getCountTicket().subscribe((reponse: any) =>{
      this.ticket.itemNumber = reponse.result.Value + 1;
    });
  }

  register(form: NgForm) {
    this.canAdd = false;
    this.message = {};
    let pass = new FormData();
    for(let key in form.value)
    pass.append(key,form.value[key]);
    pass.set('attachementFile',this.ticket.attachementFile);
    pass.set('status','20');
    this.ticketService.createOrUpdate(pass);
    //this.canAdd = true;
  }

  onFileChange(event): void {
    this.ticket.attachementFile = event.target.files[0];
  }

  onChangeCategory(event) {
    this.isTechnicalProblem = (+event.target.value == 5);
    this.isOther = (+event.target.value == 8);
    if (+event.target.value == 8) {
      return this.ticket.categoryOther;
    }
      return this.isTechnicalProblem;
  }
  
  // onChangeCategory(event){
  //   return this.isTechnicalProblem = (+event.target.value == 5)
  // }

  ngOnDestroy(): void {
      this.subscription.unsubscribe();
   //   this.subscriptionTicket.unsubscribe();
  }
}
