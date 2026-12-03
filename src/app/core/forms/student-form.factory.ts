import { FormBuilder, Validators } from '@angular/forms';

export const createStudentForm = (fb: FormBuilder) =>
  fb.group({
    documentType: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
    documentNumber: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
    firstName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
    lastName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
    birthDate: [null, Validators.required],
    reason: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(500)]],
  });
