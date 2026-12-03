import { FormBuilder, Validators } from '@angular/forms';

export const createSectionForm = (fb: FormBuilder) =>
  fb.group({
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(150)]],
    capacity: ['', [Validators.required]],
    gradeId: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(40)]],
    reason: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(500)]],
  });
