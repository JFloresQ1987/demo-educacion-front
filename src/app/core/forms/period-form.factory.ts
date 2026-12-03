import { FormBuilder, Validators } from '@angular/forms';

export const createPeriodForm = (fb: FormBuilder) =>
  fb.group({
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(150)]],
    year: [new Date().getFullYear(), [Validators.required, Validators.min(1900)]],
    startDate: [null, Validators.required],
    endDate: [null, Validators.required],
    reason: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(500)]],
  });
