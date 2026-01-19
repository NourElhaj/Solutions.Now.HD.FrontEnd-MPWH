import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { Ticket } from '../../models/ticket.model';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { User } from '../../models/user.model';
import { TicketService } from '../../services/ticket.service';
import { SearchService } from '../../services/search.service';

@Component({
  selector: 'app-ticket-list',
  templateUrl: './ticket-list.component.html',
  styleUrls: ['./ticket-list.component.css']
})
export class TicketListComponent implements OnInit, OnDestroy {
  responseData: Ticket[];
  filteredTickets: Ticket[];
  subscription: Subscription;
  canAdd: boolean;
  searchTerm: string = '';

  constructor(
    private router: Router,
    private ticketService: TicketService,
    private modalService: NgbModal,
    private searchService: SearchService
  ) { }

  ngOnInit(): void {
    const userData: { user: User; token: string; } = JSON.parse(localStorage.getItem('userData'));
    this.canAdd = (44 === +userData.user.position);
    this.ticketService.getAll(1, 1);
    this.subscription = this.ticketService.ticketsChanged.subscribe((tickets: Ticket[]) => {
      this.responseData = tickets;
      this.filterTickets(this.searchService.getSearchTerm());
    });

    // Subscribe to search term changes
    this.searchService.currentSearchTerm$.subscribe(term => {
      this.searchTerm = term; // Update local search term
      this.filterTickets(term); // Filter tickets based on the current search term
    });
  }

  filterTickets(searchTerm: string) {
    const searchTermLower = searchTerm.toLowerCase();
    if (searchTerm) {
      this.filteredTickets = this.responseData.filter(ticket =>
        (ticket.itemNumber !== null && ticket.itemNumber !== undefined && ticket.itemNumber.toString().toLowerCase().includes(searchTermLower)) ||
        (ticket.formId !== null && ticket.formId !== undefined && ticket.formId.toString().toLowerCase().includes(searchTermLower)) ||
        (ticket.category !== null && ticket.category !== undefined && ticket.category.toString().includes(searchTermLower)) ||
        (ticket.categoryDetails !== null && ticket.categoryDetails !== undefined && ticket.categoryDetails.toString().includes(searchTermLower)) ||
        (ticket.operationName !== null && ticket.operationName !== undefined && ticket.operationName.toString().includes(searchTermLower)) ||
        (ticket.firstOrganization !== null && ticket.firstOrganization !== undefined && ticket.firstOrganization.toLowerCase().includes(searchTermLower)) ||
        (ticket.status !== null && ticket.status !== undefined && ticket.status.toString().includes(searchTermLower))
      );
    } else {
      this.filteredTickets = this.responseData;
    }
  }

  onSearch() {
    this.searchService.setSearchTerm(this.searchTerm);
   // this.searchTerm = ''; // Clear the local search term
  }

  onAddTicket() {
    this.router.navigate(['ticket/add']);
  }

  onViewTicket(index: number) {
    this.router.navigate(['ticket/view/' + this.responseData[index].id]);
  }

  onAlertTicket(content) {
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result;
  }

  onEditTicket(index: number) {
    this.router.navigate(['ticket/edit/' + this.responseData[index].id]);
  }

  onDeleteTicket(index: number) {
    this.responseData.splice(index, 1);
  }

  ngOnDestroy(): void {
    this.searchService.clearSearchTerm();
    this.subscription.unsubscribe();
  }
}
