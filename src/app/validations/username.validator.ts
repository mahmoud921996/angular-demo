import { AbstractControl } from '@angular/forms';

// export function ForbiddenNameValidator(control: AbstractControl) {
//   const forbidden = /admin/.test(control.value);
//   return forbidden ? { 'forbiddenName': { value: control.value } } : null;
// }

export function ForbiddenNameValidator(forbiddenNames: RegExp[]) {
  return (control: AbstractControl) => {
    for (const forbiddenName of forbiddenNames) {
      if (forbiddenName.test(control.value)) {
        return { forbiddenName: { value: control.value } };
      }
    }
    return null;
  };
}
