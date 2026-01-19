import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';
import { Subscription } from 'rxjs';
import { QuestionService } from '../../services/question.service';
import { Question } from '../../models/question.model';
import Swal from 'sweetalert2';
import { SweetalertCustomService } from '../../services/sweetalert-custom.service';

@Component({
  selector: 'app-question',
  templateUrl: './question.component.html',
  styleUrl: './question.component.css',
})
export class QuestionComponent {
  questionForm: FormGroup;
  subscription: Subscription;
  question: Question[] = null;
  selectedItemId: number | null = null;
  responseData: any = [];
  canAction: boolean;
  canAdd: boolean;
  
  constructor(
    private questionService: QuestionService,
    public toastr: ToastrService,
    public userService: UserService,
    private sweetalertCustomService: SweetalertCustomService
  ) {}

  ngOnInit() {
    this.questionService.getAll(0, 0);
    this.canAction = true;
    const userData: {
      user: User;
      token: string;
    } = JSON.parse(localStorage.getItem('userData'));
     this.canAdd = (45 === +userData.user.position);
  
    this.subscription = this.questionService.questionChanged.subscribe(
      (question: Question[]) => {
        this.responseData = question.slice();
        let questions = new FormArray([]);
        this.responseData.forEach((element) => {
          questions.push(
            new FormGroup({
              id: new FormControl(element.id),
              serialNumber: new FormControl(element.serialNumber),
              questionName: new FormControl(element.questionName),
              mode: new FormControl(2),
            })
          );
        });
        this.questionForm = new FormGroup({
          questions: questions,
        });
      }
    );
    let questions = new FormArray([]);
    this.questionForm = new FormGroup({
      questions: questions,
    });
  }

  onSubmit(index: number) {
    this.controls[index].get('mode').setValue(2);
    this.questionService.createOrUpdate({
      id: null,
      serialNumber: +this.controls[index].get('serialNumber').getRawValue(),
      questionName: this.controls[index].get('questionName').getRawValue(),
    });
  }

  onEditQuestion(index: number) {
    this.controls[index].get('mode').setValue(3);
  }

  onUpdate(index: number) {
    this.controls[index].get('mode').setValue(2);
    this.questionService.createOrUpdate({
      id: this.responseData[index].id,
      serialNumber: this.controls[index].get('serialNumber').getRawValue(),
      questionName: this.controls[index].get('questionName').getRawValue(),
    });
  }

  async onDeleteQuestion(index: number) {
    const confirmed = await this.sweetalertCustomService.onDelete();
    if (confirmed) {
      this.onRemoveQuestion(index);
      this.questionService.delete(index);
    }
  }

  onCancelQuestion(index: number) {
    this.controls[index].get('mode').setValue(2);
    this.controls[index]
      .get('serialNumber')
      .setValue(this.responseData[index].serialNumber);
    this.controls[index]
      .get('questionName')
      .setValue(this.responseData[index].questionName);
  }

  onRemoveQuestion(index: number) {
    (<FormArray>this.questionForm.get('questions')).removeAt(index);
  }

  // onAddQuestion() {
  //   (<FormArray>this.questionForm.get('questions')).insert(0,
  //     new FormGroup({
  //       'id': new FormControl(null),
  //       'serialNumber': new FormControl(this.responseData.length + 1),
  //       'questionName': new FormControl(null),
  //       'mode': new FormControl(1)
  //     })
  //   );
  // } // Code Khaled

  onAddQuestion() {
    const questionsArray = <FormArray>this.questionForm.get('questions');
    let maxSerialNumber = 0;
    questionsArray.controls.forEach((control) => {
      const serialNumber = control.get('serialNumber').value;
      if (serialNumber > maxSerialNumber) {
        maxSerialNumber = serialNumber;
      }
    });
    const newSerialNumber = maxSerialNumber + 1;
    questionsArray.insert(
      0,
      new FormGroup({
        id: new FormControl(null),
        serialNumber: new FormControl(newSerialNumber),
        questionName: new FormControl(null),
        mode: new FormControl(1),
      })
    );
  }

  selectItem(itemId: number): void {
    this.selectedItemId = this.selectedItemId === itemId ? null : itemId;
  }

  getAnswers(id: number) {
    return this.responseData.find((obj) => obj.id === id).answers;
  }

  get controls() {
    return (<FormArray>this.questionForm.get('questions')).controls;
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
