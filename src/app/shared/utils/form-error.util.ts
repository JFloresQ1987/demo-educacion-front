import { AbstractControl, FormGroup } from '@angular/forms';

export function hasFormError(form: FormGroup, controlName: string, error: string): boolean {
  const control: AbstractControl | null = form.get(controlName);

  return !!(control && control.hasError(error) && control.dirty);
}
