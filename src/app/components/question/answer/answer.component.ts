import { Component, Input } from '@angular/core';
import { FormArray, FormControl, FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';
import { User } from '../../../models/user.model';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Answer } from '../../../models/answer.model';
import { AnswerService } from '../../../services/answer.service';
import { BaseURL } from '../../../services/helpdesk.api';
import { SweetalertCustomService } from '../../../services/sweetalert-custom.service';
import { FileService } from '../../../services/file.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-answer',
  templateUrl: './answer.component.html',
  styleUrl: './answer.component.css'
})
export class AnswerComponent {
  @Input() questionId: number;
  @Input() answer: any[];
  answerForm: FormGroup;
  subscription: Subscription;
  responseData: any = [];
  basedUrl: string;
  private userData: {
    user: User;
    token: string;
  } = JSON.parse(localStorage.getItem('userData'));

  constructor(private answerService: AnswerService,
    private router: Router,
    public toastr: ToastrService,
    private sweetalertCustomService: SweetalertCustomService,
    private fileService : FileService
    ) {
  }

  ngOnInit() {
    this.basedUrl = BaseURL;
    this.subscription = this.answerService.answerChanged.subscribe((answer: Answer[]) => {
      this.responseData = answer.filter((obj) => obj.questionId === this.questionId).slice();
      let answers = new FormArray([]);
      this.responseData.forEach(element => {
        answers.push(
          new FormGroup({
            'answerName': new FormControl(element.answerName),
            'attachement': new FormControl(element.attachement),
            'mode': new FormControl(2)
          })
        );
      });
      this.answerForm = new FormGroup({
        'answers': answers
      });
    });
    let answers = new FormArray([]);
    this.answerForm = new FormGroup({
      'answers': answers
    });
    if (this.responseData) {
      this.answer.forEach((element: Answer) => {
        element.questionId = this.questionId;
      });
      this.answerService.addAnswers(this.answer);
    }
  }

  onSubmit(index: number) {
    this.controls[index].get('mode').setValue(2);
    let pass = new FormData();
    pass.append('questionId', this.questionId.toString());
    pass.append('answerName', this.controls[index].get('answerName').getRawValue());
    pass.append('attachementFile', this.controls[index].get('attachement').getRawValue());
    this.answerService.createOrUpdate(pass);
  }

  onEditAnswer(index: number) {
    this.controls[index].get('mode').setValue(3);
  }

  onUpdate(index: number) {
    this.controls[index].get('mode').setValue(2);
    let pass = new FormData();
    pass.append('id', this.responseData[index].id);
    pass.append('questionId', this.questionId.toString());
    pass.append('answerName', this.controls[index].get('answerName').getRawValue());
    pass.append('attachementFile', this.controls[index].get('attachement').getRawValue());
    this.answerService.createOrUpdate(pass);
  }

  async onDeleteAnswer(index: number) {
    const confirmed = await this.sweetalertCustomService.onDelete();
      if (confirmed) {
        this.onRemoveAnswer(index);
        this.answerService.delete(index);
      }
  }

  onCancelAnswer(index: number) {
    this.controls[index].get('mode').setValue(2);
    this.controls[index].get('answerName').setValue(this.responseData[index].answerName);
    this.controls[index].get('attachement').setValue(this.responseData[index].attachement);
  }

  onRemoveAnswer(index: number) {
    (<FormArray>this.answerForm.get('answers')).removeAt(index);
  }

  onAddAnswer() {
    (<FormArray>this.answerForm.get('answers')).insert(0,
      new FormGroup({
        'answerName': new FormControl(null),
        'attachement': new FormControl(null),
        'mode': new FormControl(1)
      })
    );
  }

  onFileChange(event, index: number): void {
    this.controls[index].get('attachement').setValue(event.target.files[0]);
  }

  get controls() {
    return (<FormArray>this.answerForm.get('answers')).controls;
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  downloadFile(filePath: string) {
    if (!filePath) return;
  
    const fileName = filePath.substring(filePath.lastIndexOf('/') + 1);
  
    this.fileService.downloadFile(filePath).subscribe({
      next: (data: Blob) => {
        const url = window.URL.createObjectURL(data);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err) => {
        console.error("Download failed", err);
  
        Swal.fire({
          icon: 'error',
          title: 'Download Failed',
          text: 'Unable to download the file. Please try again later.',
          confirmButtonColor: '#d33'
        });
      },
    });
  }
}
