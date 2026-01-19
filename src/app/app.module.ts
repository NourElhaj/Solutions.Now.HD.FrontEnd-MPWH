import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';

import { AppComponent } from './app.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LoadingSpinnerComponent } from './shared/loading-spinner/loading-spinner.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { PlaceHolderDirective } from './shared/placeholder/placeholder.directive';
import { ToastrModule } from 'ngx-toastr';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AuthInterceptor } from './components/security/auth.interceptor';
import { LoginComponent } from './components/security/login/login.component';
import { TicketNewComponent } from './components/ticket-list/ticket-new/ticket-new.component';
import { AppRoutingModule } from './app-routing.module';
import { SharedModule } from './theme/shared/shared.module';
import { AdminComponent } from './theme/layout/admin/admin.component';
import { GuestComponent } from './theme/layout/guest/guest.component';
import { NavBarComponent } from './theme/layout/admin/nav-bar/nav-bar.component';
import { NavLeftComponent } from './theme/layout/admin/nav-bar/nav-left/nav-left.component';
import { NavSearchComponent } from './theme/layout/admin/nav-bar/nav-left/nav-search/nav-search.component';
import { NavContentComponent } from './theme/layout/admin/navigation/nav-content/nav-content.component';
import { NavItemComponent } from './theme/layout/admin/navigation/nav-content/nav-item/nav-item.component';
import { NgbDropdownModule, NgbModule, NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { NavigationComponent } from './theme/layout/admin/navigation/navigation.component';
import { NavCollapseComponent } from './theme/layout/admin/navigation/nav-content/nav-collapse/nav-collapse.component';
import { NavGroupComponent } from './theme/layout/admin/navigation/nav-content/nav-group/nav-group.component';
import { ChatUserListComponent } from './theme/layout/admin/nav-bar/nav-right/chat-user-list/chat-user-list.component';
import { NavRightComponent } from './theme/layout/admin/nav-bar/nav-right/nav-right.component';
import { FormComponent } from './components/form/form.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TicketListComponent } from './components/ticket-list/ticket-list.component';
import { TicketViewComponent } from './components/ticket-list/ticket-view/ticket-view.component';
import { TikcetSolutionComponent } from './components/ticket-list/ticket-view/tikcet-solution/tikcet-solution.component';
import { ApprovalHistoriesListComponent } from './components/approval-histories-list/approval-histories-list.component';
import { TikcetClarificationComponent } from './components/ticket-list/ticket-view/tikcet-clarification/tikcet-clarification.component';
import { TicketClarificationNewComponent } from './components/ticket-list/ticket-view/tikcet-clarification/ticket-clarification-new/ticket-clarification-new.component';
import { QuestionComponent } from './components/question/question.component';
import { AnswerComponent } from './components/question/answer/answer.component';
import { CommonModule } from '@angular/common';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { NgClickOutsideDirective } from 'ng-click-outside2';
import { TranslationModule } from './translation.module';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { NgApexchartsModule } from 'ng-apexcharts';
import { TicketAlertComponent } from './components/ticket-list/ticket-alert/ticket-alert.component';
import { TicketAlertNewComponent } from './components/ticket-list/ticket-alert/ticket-alert-new/ticket-alert-new.component';
import { ReportsComponent } from './components/reports/reports.component';
import { PermissionsComponent } from './components/security/role/permissions/permissions.component';
import { UserEditComponent } from './components/security/user-list/user-edit/user-edit.component';
import { UserListComponent } from './components/security/user-list/user-list.component';
import { RoleComponent } from './components/security/role/role.component';
import { RoleListComponent } from './components/security/role/role-list/role-list.component';
import { RoleItemComponent } from './components/security/role/role-list/role-item/role-item.component';
import { RoleEditComponent } from './components/security/role/role-edit/role-edit.component';
import { SweetAlert2LoaderService, SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';

import {HttpClient } from '@angular/common/http';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http);
}

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    LoadingSpinnerComponent,
    PlaceHolderDirective,
    AdminComponent,
    GuestComponent,
    NavBarComponent,
    NavLeftComponent,
    NavSearchComponent,
    NavContentComponent,
    NavItemComponent,
    NavigationComponent,
    NavLeftComponent,
    NavSearchComponent,
    NavContentComponent,
    NavItemComponent,
    NavCollapseComponent,
    NavGroupComponent,
    ChatUserListComponent,
    NavRightComponent,
    FormComponent,
    TicketListComponent,
    TicketNewComponent,
    TicketViewComponent,
    TikcetSolutionComponent,
    ApprovalHistoriesListComponent,
    TikcetClarificationComponent,
    TicketClarificationNewComponent,
    QuestionComponent,
    AnswerComponent,
    DashboardComponent,
    TicketAlertComponent,
    TicketAlertNewComponent,
    ReportsComponent,
    PermissionsComponent,
    UserListComponent,
    UserEditComponent,
    RoleComponent,
    RoleListComponent,
    RoleItemComponent,
    RoleEditComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    CommonModule,
    HttpClientModule,
    FontAwesomeModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    ToastrModule.forRoot({
      timeOut: 3000,
      positionClass: 'toast-bottom-right',
      preventDuplicates: true,
    }),
    MatIconModule,
    MatButtonModule,
    MatToolbarModule,
    MatSidenavModule,
    ReactiveFormsModule,
    MatListModule,
    SharedModule,
    NgbModule,
    FontAwesomeModule,
    CommonModule,
    FormsModule,
    NgbDropdownModule,
    NgbNavModule,
    NgbModule,
    NgScrollbarModule,
    NgClickOutsideDirective,
    TranslationModule,
    NgApexchartsModule,
    SweetAlert2Module.forRoot(),
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }})
  ],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: AuthInterceptor,
    multi: true
  },
  // SweetAlert2LoaderService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
