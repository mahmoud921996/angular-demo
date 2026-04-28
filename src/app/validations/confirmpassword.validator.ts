import { AbstractControl } from '@angular/forms';

export function confirmPasswordValidator(controls: AbstractControl) {
  const password = controls.get('password');
  const confirmPassword = controls.get('confirmPassword');
  if (password?.pristine || confirmPassword?.pristine) return null;
  if (password && confirmPassword && password.value !== confirmPassword.value) {
    return { misMatch: true };
  } else {
    return null;
  }
}
