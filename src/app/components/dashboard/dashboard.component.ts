import { Component, HostListener, OnInit, ViewChild } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

import {
  ChartComponent,
  ApexAxisChartSeries,
  ApexNonAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexDataLabels,
  ApexStroke,
  ApexYAxis,
  ApexLegend,
  ApexFill,
  ApexGrid,
  ApexPlotOptions,
  ApexTooltip,
  ApexMarkers
} from 'ng-apexcharts';
import { StatisticsService } from '../../services/statistics.service';
import { ResponseApi } from '../../models/response-api.model';
import { DashboardDto } from '../../models/dashboard.model';
import { DirectionService } from '../../services/direction.service';
import { GradientConfig } from '../../app-config';

export type ChartOptions = {
  series: ApexAxisChartSeries | ApexNonAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  stroke: ApexStroke;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  yaxis: ApexYAxis;
  tooltip: ApexTooltip;
  labels: string[];
  colors: string[];
  legend: ApexLegend;
  fill: ApexFill;
  grid: ApexGrid;
  markers: ApexMarkers;
};

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  navCollapsed: boolean;
  navCollapsedMob: boolean;
  windowWidth: number;
  @ViewChild('chart') chart!: ChartComponent;
  chartOptions_1!: Partial<ChartOptions>;
  chartOptions_2!: Partial<ChartOptions>;  
  responseData: DashboardDto;
  isRtl: boolean = false;

  // constructor
  constructor(private statisticsService: StatisticsService ,
    directioSerivce : DirectionService, 
    public translate: TranslateService) { }

  cards;

  ngOnInit() {
    this.statisticsService.getDashboard().subscribe((responseApi: ResponseApi) =>{
      this.responseData = responseApi.result;
      this.chartOptions_1 = { 
        chart: {
          height: 150,
          type: 'donut'
        },
        colors: [' #9da5b4', '#6096ba', '#274c77', '#a3cef1'], // Define custom colors here
        dataLabels: {
          enabled: false
        },
        plotOptions: {
          pie: {
            donut: {
              size: '75%'
            }
          }
        },
        labels: ['مغلق','تم حلها','معلقة','جديدة'],
        series: [this.responseData.closedTicketsRatio, this.responseData.solvedTicketsRatio, this.responseData.pausedTicketsRatio, this.responseData.newTicketsRatio],
        legend: {
          show: false
        },
        tooltip: {
          theme: 'datk'
        },
        grid: {
          padding: {
            top: 20,
            right: 0,
            bottom: 0,
            left: 0
          }
        },
       // colors: ['#4680ff', '#AC3E31'],
        fill: {
          opacity: [1, 1]
        },
        stroke: {
          width: 0
        }
      };
      this.cards = [
        {
         // background: 'bg-c-blue',
          title: this.translate.instant('NUMBER_OF_NEW_TICKETS'),
        //  icon: 'icon-shopping-cart',
          number: this.responseData.newTickets,
        },
        {
         // background: 'bg-c-green',
          title: this.translate.instant('NUMBER_OF_TICKETS_CLOSED'),
          //icon: 'icon-tag',
          number: this.responseData.closedTickets,
        },
        {
         // background: 'bg-c-yellow',
          title: this.translate.instant('NUMBER_OF_TICKETS_PENDING'),
         // icon: 'icon-repeat',
          number: this.responseData.pausedTickets
        },
        {
         // background: 'bg-warning',
          title: this.translate.instant('NUMBER_RESOLVED'),
        //  icon: 'icon-shopping-cart',
          number: this.responseData.solvedTickets
        }
      ];
    });
  }
}
