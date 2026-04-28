import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { userData } from './user';

@Component({
  selector: 'app-tdf',
  templateUrl: './tdf.component.html',
  styleUrl: './tdf.component.scss',
})
export class TdfComponent {
  @ViewChild('registerForm', { static: true }) signupForm: NgForm;
  defaultQuestion = 'pet';
  answer = '';
  genders = ['male', 'female'];
  userDataObj = new userData('', '', '', '', '');
  isSubmitted: boolean = false;
  onSubmit(registerForm: NgForm) {
    this.isSubmitted = true;
    this.userDataObj.username = this.signupForm.value.userData.username;
    this.userDataObj.email = this.signupForm.value.userData.email;
    this.userDataObj.secret = this.signupForm.value.secret;
    this.userDataObj.gender = this.signupForm.value.gender;
    this.userDataObj.answer = this.signupForm.value.questionAnswer;
    this.signupForm.reset();
  }

  onSuggestName() {
    const suggestedName = 'Vinisius Junior';
    this.signupForm.form.patchValue({
      userData: {
        username: suggestedName,
      },
    });
  }
}
