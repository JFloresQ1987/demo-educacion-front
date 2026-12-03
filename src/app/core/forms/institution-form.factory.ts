import { FormBuilder, Validators } from '@angular/forms';

export const createInstitutionForm = (fb: FormBuilder) =>
  fb.group({
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(150)]],
    code: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
    reason: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(500)]],
  });
