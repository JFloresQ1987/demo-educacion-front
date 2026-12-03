import { FormBuilder, Validators } from '@angular/forms';

export const createLevelForm = (fb: FormBuilder) =>
  fb.group({
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(150)]],
    reason: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(500)]],
  });
