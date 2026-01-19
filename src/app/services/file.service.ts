
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BaseURL } from './helpdesk.api';

@Injectable({
    providedIn: 'root'
})
export class FileService {

    constructor(private http: HttpClient) {}

    downloadFile(fileName: string) {
    // Call your API to download the file
    return this.http.get(`${BaseURL}/api/DownloadFile/${fileName}`, {
        responseType: 'blob',
    });
    }
}
