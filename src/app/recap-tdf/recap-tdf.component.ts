import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-recap-tdf',
  templateUrl: './recap-tdf.component.html',
  styleUrl: './recap-tdf.component.scss',
})
export class RecapTdfComponent {
  genders = ['male', 'female'];
  defaultQuestion = 'pet';
  answer = '';
  isSubmitted = false;
  userDataObj!: {
    userData: {
      username: string;
      email: string;
    },
    secret: string;
    gender: string;
    questionAnswer: string;
  };
  @ViewChild('registerationForm', { static: true }) signupForm: NgForm;
  suggestName() {
    this.signupForm.form.patchValue({
      username: 'Vini',
    });
  }
  onSubmit() {
    this.isSubmitted = true;
    console.log(this.signupForm.value);
    this.userDataObj = { ...this.signupForm.value };
  }
}
