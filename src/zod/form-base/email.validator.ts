// import { ValidatorFn, AbstractControl, ValidationErrors } from '@angular/forms';

// export const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// export function emailValidator(): ValidatorFn {
//   return (control: AbstractControl): ValidationErrors | null => {
//     if (!control.value) return null;
//     return EMAIL_PATTERN.test(control.value) ? null : { invalidEmail: true };
//   };
// }

// export function getEmailErrorMessage(control: AbstractControl): string {
//   if (control.hasError('required')) return 'Email is required';
//   if (control.hasError('email') || control.hasError('invalidEmail')) {
//     return 'Please enter a valid email address';
//   }
//   return '';
// }
