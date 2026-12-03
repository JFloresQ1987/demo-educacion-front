import { FormBuilder, Validators } from '@angular/forms';

export const createGradeForm = (fb: FormBuilder) =>
  fb.group({
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(150)]],
    levelId: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(40)]],
    reason: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(500)]],
  });
