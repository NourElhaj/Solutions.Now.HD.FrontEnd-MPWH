import { Component, OnDestroy, OnInit } from '@angular/core';
import { ApprovalHistoriesService } from '../../services/approval-histories.service';
import { ResponseApi } from '../../models/response-api.model';
import { User } from '../../models/user.model';
import { TicketService } from '../../services/ticket.service';
import { Subscription } from 'rxjs';
import { Ticket } from '../../models/ticket.model';
import { SearchService } from '../../services/search.service';

@Component({
  selector: 'app-approval-histories',
  templateUrl: './approval-histories-list.component.html',
  styleUrl: './approval-histories-list.component.css'
})
export class ApprovalHistoriesListComponent implements OnInit, OnDestroy {
  responseData: any;
  subscription: Subscription;
  filteredHistories: any[]; // Initialize filteredHistories array
  searchTerm: string = ''; // Initialize searchTerm


  constructor(private approvalHistoriesService: ApprovalHistoriesService,
              private ticketSerivce: TicketService, 
              private searchService: SearchService // Inject the SearchService
            ){}

  ngOnInit(): void {    
    const userData: {
      user: User;
      token: string;
    } = JSON.parse(localStorage.getItem('userData'));

    this.approvalHistoriesService.getAll(0, 0).subscribe((responseApi: ResponseApi) => {        
      this.responseData = responseApi.result.filter((obj) => obj.actionBy === userData.user.userName).sort((n1,n2) =>{
        if(n1.id < n2.id)
          return 1;
        if(n2.id < n1.id)
          return -1;
      });

      // Subscribe to search term changes
      this.searchService.currentSearchTerm$.subscribe(term => {
        this.filterHistories(term);
      });

      this.ticketSerivce.getAll(0,0);
      this.subscription = this.ticketSerivce.ticketsChanged.subscribe((responseApi2: Ticket[]) =>{
        this.responseData.forEach((element) => {
          element.requestSerial = responseApi2.find((obj) => obj.id === element.requestSerial)?.itemNumber;
        })
            // Initialize filteredHistories with the full response data
            this.filteredHistories = this.responseData;
      })
    });
  }

  filterHistories(searchTerm: string) {
    const searchTermLower = searchTerm.toLowerCase();
    if (searchTerm) {
      this.filteredHistories = this.responseData.filter(history =>
        (history.requestSerial !== null && history.requestSerial !== undefined && history.requestSerial.toString().toLowerCase().includes(searchTermLower)) ||
        (history.createdDate !== null && history.createdDate !== undefined && history.createdDate.toString().toLowerCase().includes(searchTermLower)) ||
        (history.expiredDate !== null && history.expiredDate !== undefined && history.expiredDate.toString().toLowerCase().includes(searchTermLower)) ||
        (history.status !== null && history.status !== undefined && history.status.toString().toLowerCase().includes(searchTermLower))
      );
    } else {
      this.filteredHistories = this.responseData;
    }
  }

  onSearch() {
    this.searchService.setSearchTerm(this.searchTerm);
  }

  isTakeAction(index: number){
    
  }

  ngOnDestroy(): void {
    this.searchService.clearSearchTerm();
    this.subscription.unsubscribe();
  }
}
