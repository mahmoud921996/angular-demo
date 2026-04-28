import { Component } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ForbiddenNameValidator } from '../validations/username.validator';
import { confirmPasswordValidator } from '../validations/confirmpassword.validator';

@Component({
  selector: 'app-reactive-forms',
  templateUrl: './reactive-forms.component.html',
  styleUrl: './reactive-forms.component.scss',
})
export class ReactiveFormsComponent {
  constructor(public fb: FormBuilder) {}
  registerationForm = this.fb.group(
    {
      username: [
        '',
        [
          Validators.required,
          Validators.minLength(5),
          ForbiddenNameValidator([/admin/, /superAdmin/]),
        ],
      ],
      password: [''],
      confirmPassword: [''],
      subscribe: [false],
      email: [''],
      address: this.fb.group({
        city: [''],
        state: [''],
        postalCode: [''],
      }),
    },
    { validator: confirmPasswordValidator }
  );

  get username() {
    return this.registerationForm.get('username');
  }
  onSubmit() {
    const username = this.registerationForm.controls['username'].value;
    const password = this.registerationForm.controls['password'].value;
    console.log(username, password);
  }
  getControl(controlName: string) {
    return this.registerationForm.get(controlName);
  }
  onLoadData() {
    this.registerationForm.setValue({
      username: 'vinisius',
      password: '123456',
      confirmPassword: '123456',
      alternativeEmails: this.fb.array([]),
      address: {
        city: 'chennai',
        state: 'Tamil Nadu',
        postalCode: '600001',
      },
    });
  }
  get alternativeEmails() {
    return this.registerationForm.get('alternativeEmails') as FormArray;
  }
  onSetEmailValidation() {
    this.registerationForm
      .get('subscribe')
      ?.valueChanges.subscribe((checkValue) => {
        const email = this.registerationForm.get('email');
        if (checkValue) {
          email?.setValidators(Validators.required);
        } else {
          email?.clearValidators();
        }
        email?.updateValueAndValidity();
      });
  }
  onAddNewEmail() {
    this.alternativeEmails.push(this.fb.control(''));
  }
  onDeleteEmail(index: number) {
    this.alternativeEmails.removeAt(index);
  }
}
