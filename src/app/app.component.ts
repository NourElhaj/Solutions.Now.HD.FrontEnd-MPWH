// import { Component, HostListener, OnInit } from '@angular/core';
// import { TranslateService } from '@ngx-translate/core';

// @Component({
//   selector: 'app-root',
//   templateUrl: './app.component.html',
//   styleUrls: ['./app.component.css']
// })
// export class AppComponent implements OnInit {
//   title = "Help Desk";
//   currentLanguage: string;

//   constructor(private translate: TranslateService) {
//     this.initializeLanguageSettings();
//   }

//   ngOnInit() {
//     this.updateBodyWidth();
//   }

//   initializeLanguageSettings() {
//     this.translate.setDefaultLang('ar');
//     this.currentLanguage = localStorage.getItem('lang') || 'ar';
//     this.translate.use(this.currentLanguage);
//     this.updateDirection();
//   }

//   updateDirection() {
//     const dir = this.currentLanguage === 'ar' ? 'rtl' : 'ltr';
//     document.documentElement.setAttribute('lang', this.currentLanguage);
//     document.documentElement.setAttribute('dir', dir);
//     document.body.setAttribute('dir', dir); // Ensure body has the correct direction
//     console.log(`Language set to: ${this.currentLanguage}, Direction set to: ${dir}`);
//   }
  

//   switchLanguage(lang: string) {
//     this.currentLanguage = lang;
//     this.translate.use(lang);
//     localStorage.setItem('lang', lang);
//     this.updateDirection();
//   }

//   @HostListener('window:resize', ['$event'])
//   onResize(event: any) {
//     this.updateBodyWidth();
//   }

//   updateBodyWidth() {
//     document.body.style.width = `${window.innerWidth}px`;
//   }
// }

import { Component, HostListener, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { SessionService } from './services/session.service';
import { Router } from '@angular/router';
import { DirectionService } from './services/direction.service';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = "Help Desk";
  currentLanguage: string;
  isRtl: boolean = false;

  toggleDirection() {
    this.directionService.toggleDirection();
  }

  constructor(
    private translate: TranslateService, 
    private sessionService: SessionService,
    private router: Router,
    private directionService : DirectionService) {
    // this.initializeLanguageSettings();
  }

  ngOnInit() {
    // this.updateBodyWidth();
    this.startSessionTimer();
    this.directionService.currentDirection.subscribe((direction) => {
      this.isRtl = direction === 'rtl';
    });
  }

  startSessionTimer(): void {
    // Start session timer 
    this.sessionService.startSession(60, () => {
      this.router.navigate(['/login']);
    });
    
  }

  @HostListener('document:mousemove')
  @HostListener('document:keypress')
  resetSessionTimer(): void {
   this.sessionService.resetSession(60, () => {
      this.router.navigate(['/login']);
    });
  }

  // initializeLanguageSettings() {
  //   this.translate.setDefaultLang('ar');
  //   this.currentLanguage = localStorage.getItem('lang') || 'ar';
  //   this.translate.use(this.currentLanguage);
  //   this.updateDirection();
  // }

  // updateDirection() {
  //   const dir = this.currentLanguage == 'ar' ? 'rtl' : 'ltr';
  //   document.documentElement.setAttribute('lang', this.currentLanguage);
  //   document.documentElement.setAttribute('dir', dir);
  //   document.body.setAttribute('dir', dir);
  //   console.log(`Language set to: ${this.currentLanguage}, Direction set to: ${dir}`);
  //   this.updateDynamicElementsDirection(dir);
  // }
  // switchLanguage(lang: string) {
  //   const dir = this.currentLanguage == 'ar' ? 'rtl' : 'ltr';
  //   console.log(`Language set to: ${this.currentLanguage}, Direction set to: ${dir}`);
  //   this.currentLanguage = lang;
  //   this.translate.use(lang);
  //   localStorage.setItem('lang', lang);
  //   this.updateDirection();
  // }
  // @HostListener('window:resize', ['$event'])
  // onResize(event: any) {
  //   this.updateBodyWidth();
  // }
  // updateBodyWidth() {
  //   document.body.style.width = `${window.innerWidth}px`;
  // }

  // updateDynamicElementsDirection(dir: string) {
  //   const elements = document.querySelectorAll('.dynamic-element');
  //   elements.forEach(element => {
  //     element.setAttribute('dir', dir);
  //   });
  // }
}


