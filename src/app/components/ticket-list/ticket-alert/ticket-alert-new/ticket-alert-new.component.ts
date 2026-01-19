import { Component, Input } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { MasterData } from '../../../../models/master-data.model';
import { ActivatedRoute } from '@angular/router';
import { MasterDataService } from '../../../../services/master-data.service';
import { TicketAlertService } from '../../../../services/ticket-alert.service';
import { ResponseApi } from '../../../../models/response-api.model';
import { NgForm } from '@angular/forms';
import { TicketAlert } from '../../../../models/ticket-alert.model';

@Component({
  selector: 'app-ticket-alert-new',
  templateUrl: './ticket-alert-new.component.html',
  styleUrl: './ticket-alert-new.component.css'
})
export class TicketAlertNewComponent {
  @Input() modalService: NgbModal;
  @Input() ticketId: number;
  masterDataList: MasterData[] = [];
  organizationLU: MasterData[] = [];
  curUser: string;

  constructor(private route: ActivatedRoute,
    private masterDataService: MasterDataService,
    private ticketAlertService: TicketAlertService) { }

  ngOnInit(): void {
    this.masterDataService.getAll(0, 0).subscribe((responseApi: ResponseApi) => {
      this.masterDataList = responseApi.result;
      this.organizationLU = this.masterDataList.filter((obj) => obj.masterId === 12);
    });
  }

  submit(form: NgForm) {
    this.ticketAlertService.createOrUpdate(new TicketAlert(undefined,this.ticketId, form.value.organization, form.value.description));
    this.modalService.dismissAll();
  }

  onClose() {
    this.modalService.dismissAll();
  }
}
