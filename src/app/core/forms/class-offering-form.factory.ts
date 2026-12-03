import { FormBuilder, Validators } from '@angular/forms';

export const createClassOfferingForm = (fb: FormBuilder) =>
  fb.group({
    periodId: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(40)]],
    periodName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
    levelId: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(40)]],
    levelName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
    gradeId: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(40)]],
    gradeName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
    sectionId: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(40)]],
    sectionName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
    capacity: [0, [Validators.required]],
    reason: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(500)]],
  });
