import { Component, Input, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MasterData } from '../../../../models/master-data.model';
import { MasterDataService } from '../../../../services/master-data.service';
import { ResponseApi } from '../../../../models/response-api.model';
import { ApprovalHistoriesService } from '../../../../services/approval-histories.service';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { User } from '../../../../models/user.model';
import { HttpClient } from '@angular/common/http';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { TicketSolutionService } from '../../../../services/ticket-solution.service';
import { TicketSolution } from '../../../../models/ticket-solution.model';
import { BaseURL } from '../../../../services/helpdesk.api';
import { ToastrService } from 'ngx-toastr';
import { FileService } from '../../../../services/file.service';

@Component({
  selector: 'app-tikcet-solution',
  templateUrl: './tikcet-solution.component.html',
  styleUrl: './tikcet-solution.component.css'
})
export class TikcetSolutionComponent implements OnInit {
  @Input() requesterSol: string;
  @Input() ticketSolutionsCount: number;
  @Input() itemNumber: number;
  @Input() ticketSolution: TicketSolution = null;
  @Input() canEditLastSolution: boolean;
  masterDataList: MasterData[] = [];
  organizationLU: MasterData[] = [];
  priorityLU: MasterData[] = [];
  statusLU: MasterData[] = [];
  formsLU: MasterData[];
  isTransfer = false;
  isReject = false;
  Reject = 'مرفوضة';
  RejectUrl: string;
  TransferUrl: string;
  BackUrl: string;
  ticketId: number;
  canEdit: boolean;
  attachementFile: File;
  idApprovalHistory: number = null;
  curStep: number;
  submitTitle: string;
  basedUrl: string;
  solutionLabel: string;
  saveOnly: boolean = false;
  theLast: boolean = false;

  constructor(private masterDataService: MasterDataService,
    private ticketSolutionService: TicketSolutionService,
    private approvalHistoriesService: ApprovalHistoriesService,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private modalService: NgbModal,
    public toastr: ToastrService,
    private fileService : FileService) { }

  ngOnInit(): void {
    const userData: {
      user: User;
      token: string;
    } = JSON.parse(localStorage.getItem('userData'));
    const stat = this.ticketSolution.status?.toString();
    this.solutionLabel = this.ticketSolution.lastModifiedAt ? this.ticketSolution.lastModifiedAt : this.ticketSolution.createdAt;
    this.basedUrl = BaseURL;
    this.isTransfer = (this.ticketSolution.specialization !== 31 && !!this.ticketSolution.specialization);
    this.isReject = (stat == this.Reject && !!this.ticketSolution.rejectReason)
    this.canEdit = false;
    if (this.canEditLastSolution) {
      this.route.params.subscribe(
        (params: Params) => {
          this.ticketId = +params['id'];
          this.masterDataService.getAll(0, 0).subscribe((responseApi: ResponseApi) => {
            this.masterDataList = responseApi.result;
            this.formsLU = this.masterDataList.filter((obj) => obj.masterId === 11);
            this.organizationLU = this.masterDataList.filter((obj) => obj.masterId === 12);
            this.priorityLU = this.masterDataList.filter((obj) => obj.masterId === 9);
            if (this.itemNumber == this.ticketSolutionsCount) {
              this.theLast = true;
              this.ticketSolution.status = this.masterDataList.find((obj) => obj.descAR === this.ticketSolution.status?.toString())?.id
              this.ticketSolution.organization = this.organizationLU.find((obj) => obj.descAR === this.ticketSolution.organization?.toString())?.id
              this.ticketSolution.priority = this.priorityLU.find((obj) => obj.descAR === this.ticketSolution.priority?.toString())?.id
              this.ticketSolution.specialization = this.formsLU.find((obj) => obj.descAR === this.ticketSolution.specialization?.toString())?.id
            }
            this.approvalHistoriesService.getAll(0, 0).subscribe((responseApi2: ResponseApi) => {
              const cur = responseApi2.result.filter((obj) => obj.requestSerial === this.ticketId 
                && +obj.requestType === 38 && obj.actionBy === userData.user.userName && !obj.actionDate);
              if (cur.length) {
                const urls: any = JSON.parse(cur[cur.length - 1].url);
                this.curStep = cur[cur.length - 1].step;
                if (this.curStep == 1) {
                  this.RejectUrl = urls.FinalReject;
                  this.TransferUrl = urls.Accept1;
                  this.BackUrl = urls.RequestForClarification;
                  this.idApprovalHistory = cur[cur.length - 1].id;
                  this.canEdit = true;
                  this.submitTitle = 'SUBMIT_1_SOLUTION_TICKET_BUTTON';
                  this.statusLU = this.masterDataList.filter((obj) => obj.id == 24 || obj.id == 22 || obj.id == 21 || obj.id == 37);
                }
                if (this.curStep == 2) {
                  this.TransferUrl = urls.Accept;
                  this.idApprovalHistory = cur[cur.length - 1].id;
                  this.canEdit = true;
                  this.submitTitle = 'SUBMIT_2_SOLUTION_TICKET_BUTTON';
                  this.statusLU = this.masterDataList.filter((obj) => obj.id == 22 || obj.id == 21 || obj.id == 37);
                }
                if (this.curStep == 3) {
                  this.TransferUrl = urls.FinalAccept;
                  this.RejectUrl = urls.Reject1;
                  this.idApprovalHistory = cur[cur.length - 1].id;
                  this.canEdit = true;
                  this.submitTitle = 'SUBMIT_3_SOLUTION_TICKET_BUTTON';
                  this.statusLU = this.masterDataList.filter((obj) => obj.id == 42 || obj.id == 22);
                }
              }
            });
          });
        }
      )
    }
  }

  submit(form: NgForm) {
    let pass = new FormData();
    for (let key in form.value)
      if(form.value[key])
        pass.append(key, form.value[key]);
    if (this.ticketSolution.id)
      pass.set('id', this.ticketSolution.id.toString());
    pass.set('ticketId', this.ticketId.toString());
    pass.set('attachementFile', this.attachementFile);
    if (this.saveOnly)
      this.ticketSolutionService.createOrUpdate(pass);
    else
      this.ticketSolutionService.createOrUpdate(pass, this.TransferUrl, this.idApprovalHistory);
    this.saveOnly = false;
  }

  onSaveOnly(form: NgForm) {
    this.saveOnly = true;
    this.submit(form);
  }

  onFinalReject(form: NgForm) {
    let pass = new FormData();
    for (let key in form.value)
      if(form.value[key])
        pass.append(key, form.value[key]);
    if (this.ticketSolution.id)
      pass.set('id', this.ticketSolution.id.toString());
    pass.set('ticketId', this.ticketId.toString());
    pass.set('attachementFile', this.attachementFile);
    this.ticketSolutionService.createOrUpdate(pass, this.RejectUrl, this.idApprovalHistory);
  }

  onBack(content) {
    // this.http.get(this.BackUrl).subscribe((reponse) =>{
    //   this.router.navigate(['notifications'])
    // });
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then();
  }

  onReject(form: NgForm) {
    let pass = new FormData();
    for (let key in form.value)
      if(form.value[key])
        pass.append(key, form.value[key]);
    if (this.ticketSolution.id)
      pass.set('id', this.ticketSolution.id.toString());
    pass.set('ticketId', this.ticketId.toString());
    pass.set('attachementFile', this.attachementFile);
    this.ticketSolutionService.createOrUpdate(pass, this.RejectUrl, this.idApprovalHistory);
  }

  onChangeSepcialization(event) {
    this.isTransfer = (+event.target.id !== 31);
  }

  onChangeStatus(event) {
    this.isReject = (+event.target.value === 37)
  }

  onFileChange(event): void {
    this.attachementFile = event.target.files[0];
  }

  private showSuccess(message: string) {
    this.toastr.success(message, 'Success');
  }

    
  downloadFile(filePath: string) {
      if (!filePath) return;
      
      const fileName = filePath.substring(filePath.lastIndexOf('/') + 1);
      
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
}
