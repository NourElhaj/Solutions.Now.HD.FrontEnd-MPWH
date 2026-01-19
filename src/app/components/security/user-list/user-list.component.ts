import { Component, OnDestroy, OnInit } from '@angular/core';
import { UserService } from '../../../services/user.service';
import { ResponseApi } from '../../../models/response-api.model';
import { User } from '../../../models/user.model';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { SweetalertCustomService } from '../../../services/sweetalert-custom.service';
import { SearchService } from '../../../services/search.service';
import { Subscription } from 'rxjs';
import { UserEditComponent } from './user-edit/user-edit.component';

@Component({
  selector: 'app-user',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit, OnDestroy {
  usersList: User[] = [];
  filteredUsers: User[];
  searchTerm: string = '';
  subscription: Subscription;

  constructor(
    private userService: UserService,
    private modalService: NgbModal,
    private router: Router,
    public toastr: ToastrService,
    private sweetalertCustomService: SweetalertCustomService,
    private searchService: SearchService
  ) {}

  ngOnInit(): void {
    this.userService.getAll(0, 0).subscribe((responseApi2: ResponseApi) => {
      this.usersList = <User[]>responseApi2.result.pagedResult;
      this.filterUsers(this.searchService.getSearchTerm());
    });

    // Subscribe to search term changes
    this.subscription = this.searchService.currentSearchTerm$.subscribe(term => {
      this.filterUsers(term);
    });
  }

  filterUsers(searchTerm: string) {
    const searchTermLower = searchTerm.toLowerCase();
    if (searchTerm) {
      this.filteredUsers = this.usersList.filter(User =>
        (User.name && User.name.toString().toLowerCase().includes(searchTermLower)) ||
        (User.email && User.email.toString().toLowerCase().includes(searchTermLower)) ||
        (User.password && User.password.toString().includes(searchTermLower)) ||
        (User.phoneNumber && User.phoneNumber.toString().includes(searchTermLower)) ||
        (User.position && User.position.toString().includes(searchTermLower)) ||
        (User.role && User.role.toLowerCase().includes(searchTermLower)) ||
        (User.userName && User.userName.toString().includes(searchTermLower))
      );
    } else {
      this.filteredUsers = this.usersList;
    }
  }

  onSearch() {
    this.searchService.setSearchTerm(this.searchTerm);
  }

  onEditUser(user: User) {
    const modalRef = this.modalService.open(UserEditComponent, { ariaLabelledBy: 'modal-basic-title' });
    modalRef.componentInstance.user = user; // Pass the selected user data to the edit component
  }

  async onDeleteUser(id: string) {
    const confirmed = await this.sweetalertCustomService.onDelete();
    if (confirmed) {
      this.userService.delete(id).subscribe(() => {
        this.showSuccess('Success');
        let currentUrl = this.router.url;
        this.router.routeReuseStrategy.shouldReuseRoute = () => false;
        this.router.onSameUrlNavigation = 'reload';
        this.router.navigate([currentUrl]);
      });
    }
  }

  private showSuccess(message: string) {
    this.toastr.success(message, 'Success');
  }

  ngOnDestroy(): void {
    this.searchService.clearSearchTerm(); // Clear the search term when the component is destroyed
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
