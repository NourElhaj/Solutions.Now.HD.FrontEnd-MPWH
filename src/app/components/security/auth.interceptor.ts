import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { User } from '../../models/user.model';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        let authRequest: any;
        const userData: {
            user: User;
            token: string;
        } = JSON.parse(localStorage.getItem('userData'));

        if (userData) {
            authRequest = req.clone({
                setHeaders: {
                    'Authorization': 'Bearer ' + userData.token
                }
            });
            return next.handle(authRequest);
        } else {
            return next.handle(req);
        }
    }
}