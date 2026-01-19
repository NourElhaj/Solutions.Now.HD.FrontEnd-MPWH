import { Component, OnInit } from '@angular/core';
import { MasterData } from '../../models/master-data.model';
import { StatisticsService } from '../../services/statistics.service';
import { ResponseApi } from '../../models/response-api.model';
import { MasterDataService } from '../../services/master-data.service';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.css'
})
export class ReportsComponent implements OnInit {
  responseData: any;
  reportData: Report[] = [];
  masterDataList: MasterData[] = [];
  organizationLU: MasterData[] = [];
  statusLU: any[] = [];
  ticketsCount: number;
  taskStatus: string;
  organization: string;

  constructor(private statisticsService: StatisticsService,
              private masterDataService: MasterDataService){ }

  ngOnInit(): void {
    this.masterDataService.getAll(0,0).subscribe((responseApi: ResponseApi) => {
      this.masterDataList = responseApi.result;
      this.organizationLU = this.masterDataList.filter((obj) => obj.masterId === 12);
    });
    this.statisticsService.getAll().subscribe((responseApi: ResponseApi) =>{
      this.responseData = responseApi;
      let statusSet = new Set();
      this.responseData.result.forEach(element => {
        if(element.status)
          statusSet.add(element.status);
      });
      this.statusLU = [...statusSet.values()]
    });
  }

  submit(form: NgForm){
    this.reportData = this.responseData.result.filter((obj) => obj.organization == form.controls.organization.value
                                                        && obj.status == form.controls.status.value);
    this.ticketsCount = this.reportData.length;
    this.taskStatus = form.controls.status.value;
    this.organization = form.controls.organization.value;
  }
}
