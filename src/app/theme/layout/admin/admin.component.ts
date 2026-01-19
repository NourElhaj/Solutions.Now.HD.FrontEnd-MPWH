import { Component, HostListener, OnInit } from '@angular/core';
import { Location, LocationStrategy } from '@angular/common';
import { GradientConfig } from '../../../app-config';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {
  navCollapsed: boolean;
  navCollapsedMob: boolean;
  windowWidth: number;
  constructor(
    private location: Location,
    private locationStrategy: LocationStrategy,
    public translateService: TranslateService
  ) {
    let current_url = this.location.path();
    const baseHref = this.locationStrategy.getBaseHref();
    if (baseHref) {
      current_url = baseHref + this.location.path();
    }
    this.windowWidth = window.innerWidth;
    if (current_url === baseHref + '/layout/collapse-menu' || (this.windowWidth >= 992 && this.windowWidth <= 1024)) {
      GradientConfig.collapse_menu = true;
    }
    this.navCollapsed = this.windowWidth >= 992 ? GradientConfig.collapse_menu : false;
    this.navCollapsedMob = false;
    // Initialize language settings
    this.initializeLanguageSettings();
  }
  ngOnInit() {
    this.setDirection();
  }
  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.windowWidth = event.target.innerWidth;
    this.navCollapsed = this.windowWidth >= 992 ? GradientConfig.collapse_menu : false;
  }
  switchLanguage(lang: string) {
    this.translateService.use(lang);
    localStorage.setItem('lang', lang);
    this.setDirection();
  }
  setDirection(): void {
    const lang = this.translateService.currentLang || localStorage.getItem('lang') || 'en';
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', dir);
    document.body.setAttribute('dir', dir);
    console.log(`Language set to: ${lang}, Direction set to: ${dir}`);
  }
  navMobClick() {
    if (this.windowWidth < 992) {
      if (this.navCollapsedMob && !document.querySelector('app-navigation.pcoded-navbar')?.classList.contains('mob-open')) {
        this.navCollapsedMob = !this.navCollapsedMob;
        setTimeout(() => {
          this.navCollapsedMob = !this.navCollapsedMob;
        }, 100);
      } else {
        this.navCollapsedMob = !this.navCollapsedMob;
      }
    }
  }
  initializeLanguageSettings() {
    this.translateService.setDefaultLang('en');
    const lang = localStorage.getItem('lang') || 'en';
    this.translateService.use(lang);
    this.setDirection();
  }
}