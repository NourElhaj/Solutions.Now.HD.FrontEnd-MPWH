import { BaseURL } from './helpdesk.api';
import { Ticket } from '../models/ticket.model';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subject } from 'rxjs';
import { ResponseApi } from '../models/response-api.model';
import { ToastrService } from 'ngx-toastr';
import { Question } from '../models/question.model';
import { Answer } from '../models/answer.model';
import { AnswerService } from './answer.service';

@Injectable({
  providedIn: 'root'
})
export class QuestionService {
  questionChanged = new Subject<Question[]>();
  private question: Question[];

  constructor(private http: HttpClient,
    private answerService: AnswerService,
    public toastr: ToastrService) { }

  getAll(page: number, count: number) {
    return this.http.get(`${BaseURL}/api/questions/GetQuestions`).subscribe((responceApi: ResponseApi) => {
      this.question = responceApi.result;
      this.questionChanged.next(this.question.slice());
    });
  }

  getForm(index: number) {
    return this.question.slice()[index];
  }

  createOrUpdate(question: any) {
    return this.http.post(`${BaseURL}/api/questions/CreateOrUpdateQuestionCommand`, question).subscribe((responce: any) => {
      this.showSuccess('Success');
      if (!question.id) {
        this.question.unshift(responce.Value);
      }else{
        let indexEditedquestion = this.question.findIndex((obj) => obj.id == question.id);
        this.question[indexEditedquestion].questionName = question.questionName;
      }
      this.questionChanged.next(this.question.slice());
    });
  }

  private showSuccess(message: string) {
    this.toastr.success(message, 'Success');
  }

  addForm(question: Question) {
    this.question.unshift(question);
    this.questionChanged.next(this.question.slice());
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
    this.answerService.deleteFromQuestion(this.question[index].id);
    return this.http.delete(`${BaseURL}/api/questions/Delete?id=${this.question[index].id}`).subscribe((repsonce: any) => {
      this.showSuccess("Delete");
      this.question.splice(index, 1);
      this.questionChanged.next(this.question.slice());
    });
  }
}