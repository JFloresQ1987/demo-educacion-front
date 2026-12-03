import { FormBuilder, Validators } from '@angular/forms';

export const createCampusForm = (fb: FormBuilder) =>
  fb.group({
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(150)]],
    address: ['', [Validators.minLength(3), Validators.maxLength(300)]],
    phone: ['', [Validators.minLength(3), Validators.maxLength(20)]],
    email: ['', [Validators.minLength(3), Validators.maxLength(100)]],
    // isMain: [false, [Validators.required]],
    institutionId: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(40)]],
    reason: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(500)]],
  });
