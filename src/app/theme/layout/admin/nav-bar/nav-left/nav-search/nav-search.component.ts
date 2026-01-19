import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { SearchService } from '../../../../../../services/search.service';

@Component({
  selector: 'app-nav-search',
  templateUrl: './nav-search.component.html',
  styleUrls: ['./nav-search.component.scss']
})

export class NavSearchComponent implements OnInit {
  searchTerm: string = '';

  constructor(private searchService: SearchService) { }

  ngOnInit(): void {
  }

  onSearch() {
    this.searchService.setSearchTerm(this.searchTerm);
  }
}

// export class NavSearchComponent {
//   searchTerm: string = '';
//   @Output() search: EventEmitter<string> = new EventEmitter<string>();

//   onSearch() {
//     this.search.emit(this.searchTerm);
//   }
// }
