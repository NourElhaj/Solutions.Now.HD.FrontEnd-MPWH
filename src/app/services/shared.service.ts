import { Injectable, EventEmitter } from '@angular/core';
import { BaseURL } from './helpdesk.api';
import { HttpClient } from '@angular/common/http';
import { ResponseApi } from '../models/response-api.model';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedService {

  public static instance: SharedService = null;
  
  showTemplate = new EventEmitter<boolean>();

  constructor(private http: HttpClient) {
    return SharedService.instance = SharedService.instance || this;
  }

  isLoggedIn(): boolean {
    return true;
  }
  
  isAuth(url: string){
    if(url.includes('/ticket/view/'))
      url = '/ticket/view/';
    return this.http.get(`${BaseURL}/api/AuthGuard/IsAuthorizedRequest?Url=`+url).pipe(map((responceApi: ResponseApi) =>{
      return responceApi.result;
    }));
  }
}
