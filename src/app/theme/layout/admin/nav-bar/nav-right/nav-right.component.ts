// Angular Import
import { Component, DoCheck, OnInit } from '@angular/core';
import { animate, style, transition, trigger } from '@angular/animations';

// bootstrap
import { NgbDropdownConfig } from '@ng-bootstrap/ng-bootstrap';
import { GradientConfig } from '../../../../../app-config';
import { Router } from '@angular/router';
import { User } from '../../../../../models/user.model';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-nav-right',
  templateUrl: './nav-right.component.html',
  styleUrls: ['./nav-right.component.scss'],
  providers: [NgbDropdownConfig],
  animations: [
    trigger('slideInOutLeft', [
      transition(':enter', [style({ transform: 'translateX(100%)' }), animate('300ms ease-in', style({ transform: 'translateX(0%)' }))]),
      transition(':leave', [animate('300ms ease-in', style({ transform: 'translateX(100%)' }))])
    ]),
    trigger('slideInOutRight', [
      transition(':enter', [style({ transform: 'translateX(-100%)' }), animate('300ms ease-in', style({ transform: 'translateX(0%)' }))]),
      transition(':leave', [animate('300ms ease-in', style({ transform: 'translateX(-100%)' }))])
    ])
  ]
})
export class NavRightComponent implements DoCheck, OnInit {
  // public props
  visibleUserList: boolean = false;
  chatMessage: boolean = false;
  friendId!: number;
  userData: any;
  gradientConfig = GradientConfig;
  currentLanguage: string = 'en';

  // constructor
  constructor(
    private router: Router,
    private translate: TranslateService
  ) {}

  ngOnInit(): void {
    const storedUserData = localStorage.getItem('userData');
    if (storedUserData) {
      const userData: { user: User; token: string } = JSON.parse(storedUserData);
      this.userData = userData;
    }

    this.currentLanguage = localStorage.getItem('lang') || 'en';
    this.translate.use(this.currentLanguage);
    this.updateDirection();
  }

  // public method
  onChatToggle(friendID: number) {
    this.friendId = friendID;
    this.chatMessage = !this.chatMessage;
  }

  onChangeLanguage(): void {
    if (this.currentLanguage === 'en') {
      this.currentLanguage = 'ar';
      this.translate.use('ar');
      localStorage.setItem('lang', 'ar');
    } else {
      this.currentLanguage = 'en';
      this.translate.use('en');
      localStorage.setItem('lang', 'en');
    }
    this.updateDirection();
    location.reload(); // Refresh the page
  }

  getCurrentLanguageName(): string {
    return this.currentLanguage === 'en' ? ' English' : ' العربية ';
  }

  updateDirection(): void {
    const dir = this.currentLanguage === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('lang', this.currentLanguage);
    document.documentElement.setAttribute('dir', dir);
  }

  onLogout(): void {
    this.router.navigate(['/login']);
    localStorage.removeItem('userData');
  }

  ngDoCheck() {
    const body = document.querySelector('body');
    if (body?.classList.contains('elite-rtl')) {
      this.gradientConfig.isRtlLayout = true;
    } else {
      this.gradientConfig.isRtlLayout = false;
    }
  }
}
