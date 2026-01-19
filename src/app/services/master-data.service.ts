import { BaseURL } from './helpdesk.api';
import { Ticket } from '../models/ticket.model';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MasterData } from '../models/master-data.model';

@Injectable({
  providedIn: 'root'
})
export class MasterDataService {

  constructor(private http: HttpClient) { }

  getAll(page: number, count: number) {
    return this.http.get(`${BaseURL}/api/MasterDatas/GetMasterDatas`);
  }

  createOrUpdate(masterData: MasterData) { 
    return this.http.post(`${BaseURL}/api/MasterDatas/CreateOrUpdateMasterDataCommand`, masterData);
  }
  
  findByParams(page: number, count: number, assignedToMe: boolean, t: Ticket) {
   /* t.number = t.number == null ? 0 : t.number;
    t.title = t.title == '' ? 'uninformed' : t.title;
    t.status = t.status == '' ? 'uninformed' : t.status;
    t.priority = t.priority == '' ? 'uninformed' : t.priority;
    return this.http.get(`${BaseURL}/api/ticket/${page}/${count}/${t.number}/${t.title}/${t.status}/${t.priority}/${assignedToMe}`);
  */}

  findById(id: string) {
    return this.http.get(`${BaseURL}/api/MasterDatas/${id}`);
  }

  delete(id: string) {
    return this.http.delete(`${BaseURL}/api/MasterDatas/delete/${id}`);
  }

  changeStatus(status: string, ticket: Ticket) {
    return this.http.put(`${BaseURL}/api/MasterDatas/${ticket.id}/${status}`, ticket);
  }

  summary() {
    return this.http.get(`${BaseURL}/api/MasterDatas/summary`);
  }
}