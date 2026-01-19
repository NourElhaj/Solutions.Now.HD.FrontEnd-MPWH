import { BaseURL } from './helpdesk.api';
import { Ticket } from '../models/ticket.model';
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Subject } from 'rxjs';
import { ResponseApi } from '../models/response-api.model';
import { ToastrService } from 'ngx-toastr';
import { Answer } from '../models/answer.model';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class AnswerService {
  answerChanged = new Subject<Answer[]>();
  private answer: Answer[];

  constructor(private http: HttpClient,
              public toastr: ToastrService) { }

  getAll(page: number, count: number) {
    return this.http.get(`${BaseURL}/api/answers/GetAnswers`).subscribe((responceApi: ResponseApi) =>{
      this.answer = responceApi.result;
      this.answerChanged.next(this.answer.slice());
    });
  }

  getAnswer(index: number){
    return this.answer.slice()[index];
  }

  createOrUpdate(answer: FormData) { 
    const headers = new HttpHeaders();
    headers.set('Content-Type', 'multipart/form-data');
    return this.http.post(`${BaseURL}/api/answers/CreateOrUpdateAnswerCommand`, answer, { headers }).subscribe({
      next: (response: any) => {

        if (response?.IsFailure) {
          this.showError(`Answer creation failed: ${response.Error || 'Unknown error'}`);
          return;
        }
        this.showSuccess('Success');
        if (!answer.get('id')) {
          this.answer.unshift(response.Value);
        } else {
          // Existing answer update
          const indexEditedQuestion = this.answer.findIndex(obj => obj.id === +answer.get('id'));
          if (indexEditedQuestion !== -1) {
            this.answer[indexEditedQuestion] = response.Value;
          } else {
            console.warn('Edited answer not found in the list.');
          }
        }
    
        this.answerChanged.next(this.answer.slice());
      },
      error: (err) => {
        this.showError('Failed to create or update the answer.');
      }
    });
    
  }
    private showError(message: string): void {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: message,
        confirmButtonText: 'OK'
      }).then((result) => {
        if (result.isConfirmed) {
          location.reload(); // Refresh the page
        }
      });
    }

  private showSuccess(message: string) {
    this.toastr.success(message, 'Success');
  }  

  addAnswer(answer:Answer){
    this.answer.push(answer);
    this.answerChanged.next(this.answer.slice());
  }

  addAnswers(answers: Answer[]){
    this.answer = answers;
    this.answerChanged.next(this.answer.slice());
  }
  
  findByParams(page: number, count: number, assignedToMe: boolean, t: Ticket) {
   /* t.number = t.number == null ? 0 : t.number;
    t.title = t.title == '' ? 'uninformed' : t.title;
    t.status = t.status == '' ? 'uninformed' : t.status;
    t.priority = t.priority == '' ? 'uninformed' : t.priority;
    return this.http.get(`${BaseURL}/api/ticket/${page}/${count}/${t.number}/${t.title}/${t.status}/${t.priority}/${assignedToMe}`);
  */}

  findById(id: string) {
    return this.http.get(`${BaseURL}/api/MasterDatas/${id}`);
  }

  delete(index: number) {
    return this.http.delete(`${BaseURL}/api/answers/Delete?id=${this.answer[index].id}`).subscribe((repsonce: any) => {
      this.showSuccess("Delete");
      this.answer.splice(index,1);
      this.answerChanged.next(this.answer.slice());
    });
  }
  
  deleteFromQuestion(questionId: number) {
    return this.http.delete(`${BaseURL}/api/Answers/DeleteAnswers?questionId=${questionId}`).subscribe((repsonce: any) => {
      this.showSuccess("Delete");
    });
  }
}