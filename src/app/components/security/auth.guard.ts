import { Observable } from 'rxjs';
import { ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { Injectable } from '@angular/core';
import { User } from '../../models/user.model';
import { SharedService } from '../../services/shared.service';

@Injectable({
    providedIn: 'root'
})
export class AuthGuard {

    constructor(private router: Router,
                private sharedService: SharedService) {
    }

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> | boolean | Promise<boolean> {
        const userData: {
            user: User;
            token: string;
        } = JSON.parse(localStorage.getItem('userData'));
        if (userData) {
            return this.sharedService.isAuth(state.url).pipe((data) =>{
                return data;
            });
        }else{
            this.router.navigate(['/login']);
            return false;
        }
    }

}