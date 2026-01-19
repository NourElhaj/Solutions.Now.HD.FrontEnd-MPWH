import { BaseURL } from './helpdesk.api';
import { Ticket } from '../models/ticket.model';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MasterData } from '../models/master-data.model';
import { ApprovalHistories } from '../models/approval-histories.model';

@Injectable({
  providedIn: 'root'
})
export class ApprovalHistoriesService {

  constructor(private http: HttpClient) { }

  getAll(page: number, count: number) {
    return this.http.get(`${BaseURL}/api/ApprovalHistory/GetApprovalHistory`);
  }

  createOrUpdate(approvalHistory: ApprovalHistories) { 
    const x = {
      id : approvalHistory.id,
      actionDate: approvalHistory.actionDate,
      status: +approvalHistory.status,
      seen: approvalHistory.seen,
      note: approvalHistory.note
    }
    return this.http.post(`${BaseURL}/api/ApprovalHistory/CreateOrUpdateApprovalHistoryCommand`, x).subscribe((responce: any) => {
      
    });
  }
  
  findByParams(page: number, count: number, assignedToMe: boolean, t: Ticket) {
   /* t.number = t.number == null ? 0 : t.number;
    t.title = t.title == '' ? 'uninformed' : t.title;
    t.status = t.status == '' ? 'uninformed' : t.status;
    t.priority = t.priority == '' ? 'uninformed' : t.priority;
    return this.http.get(`${BaseURL}/api/ticket/${page}/${count}/${t.number}/${t.title}/${t.status}/${t.priority}/${assignedToMe}`);
  */}

  // findById(id: string) {
  //   return this.http.get(`${BaseURL}/api/MasterDatas/${id}`);
  // }

}