import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { LoginComponent } from "./components/security/login/login.component";
import { AuthGuard } from "./components/security/auth.guard";
import { TicketNewComponent } from "./components/ticket-list/ticket-new/ticket-new.component";
import { AdminComponent } from "./theme/layout/admin/admin.component";
import { FormComponent } from "./components/form/form.component";
import { TicketListComponent } from "./components/ticket-list/ticket-list.component";
import { TicketViewComponent } from "./components/ticket-list/ticket-view/ticket-view.component";
import { ApprovalHistoriesListComponent } from "./components/approval-histories-list/approval-histories-list.component";
import { QuestionComponent } from "./components/question/question.component";
import { DashboardComponent } from "./components/dashboard/dashboard.component";
import { ReportsComponent } from "./components/reports/reports.component";
import { PermissionsComponent } from "./components/security/role/permissions/permissions.component";
import { UserListComponent } from "./components/security/user-list/user-list.component";
import { RoleComponent } from "./components/security/role/role.component";

const appRoutes: Routes = [
  {
    path: '', component: AdminComponent,
    children: [
      {
        path: 'dashboard',
        component: DashboardComponent, canActivate: [AuthGuard]
      },
      {
        path: '', redirectTo: '/dashboard', pathMatch: 'full'
      },
      {
        path: 'forms',
        component: FormComponent, canActivate: [AuthGuard]
      },
      {
        path: 'ticket',
        component: TicketListComponent, canActivate: [AuthGuard]
      },
      {
        path: 'ticket/add',
        component: TicketNewComponent, canActivate: [AuthGuard]
      },
      {
        path: 'ticket/view/:id',
        component: TicketViewComponent, canActivate: [AuthGuard]
      },
      {
        path: 'notifications',
        component: ApprovalHistoriesListComponent, canActivate: [AuthGuard]
      },
      {
        path: 'questions',
        component: QuestionComponent, canActivate: [AuthGuard]
      },
      {
        path: 'reports',
        component: ReportsComponent, canActivate: [AuthGuard]
      },
      {
        path: 'roles',
        component: RoleComponent, canActivate: [AuthGuard]
        , children: [
          { path: ':role', component: PermissionsComponent }
        ]
      },
      {
        path: 'users',
        component: UserListComponent, canActivate: [AuthGuard]
      }
    ]
  },
  { path: 'login', component: LoginComponent },
  // { path: 'user-new', component: UserNewComponent, canActivate: [AuthGuard]},
  // { path: 'user-new/:id', component: UserNewComponent, canActivate: [AuthGuard]},
  // { path: 'user-list', component: UserListComponent, canActivate: [AuthGuard]},
  // { path: '', redirectTo: 'login', pathMatch: 'full' },
  // { path: 'recipes', loadChildren: () => import('./recipes/recipes.module').then(m => m.RecipesModule) },
  // { path: 'shopping-list', loadChildren: () => import('./shopping-list/shopping-list.module').then(m => m.ShoppingListModule) }
]

@NgModule({
  //   imports: [RouterModule.forRoot(appRoutes, { preloadingStrategy: PreloadAllModules })],
  imports: [RouterModule.forRoot(appRoutes)],
  exports: [RouterModule]
})

export class AppRoutingModule {

}