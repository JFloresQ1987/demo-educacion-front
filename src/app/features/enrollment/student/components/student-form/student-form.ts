import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { AutoFocusModule } from 'primeng/autofocus';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DatePicker } from 'primeng/datepicker';
import { FluidModule } from 'primeng/fluid';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { TooltipModule } from 'primeng/tooltip';
import { createStudentForm } from '../../../../../core/forms/student-form.factory';
import { StudentService } from '../../../../../core/services/student.service';
import { ConfirmService } from '../../../../../shared/services/confirm.service';
import { handleApiError } from '../../../../../shared/utils/api-error.util';
import { studentFormBreadcrumb } from '../../../../../shared/utils/breadcrumb.util';
import { hasFormError } from '../../../../../shared/utils/form-error.util';

@Component({
  selector: 'app-student-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    BreadcrumbModule,
    InputTextModule,
    ButtonModule,
    CardModule,
    FluidModule,
    TextareaModule,
    DatePicker,
    TooltipModule,
    AutoFocusModule,
  ],
  templateUrl: './student-form.html',
  styleUrl: './student-form.scss',
})
export class StudentForm implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly studentService = inject(StudentService);
  private readonly confirmService = inject(ConfirmService);
  private readonly messageService = inject(MessageService);

  private studentId!: string;
  breadcrumbHome = { icon: 'pi pi-home', label: 'Período Académico', to: '/' };
  breadcrumbItems = signal<any[]>([]);
  isEdit = signal(false);
  minFecha?: Date;
  maxFecha?: Date;
  form!: FormGroup;

  ngOnInit(): void {
    this.form = createStudentForm(this.fb);

    const id = this.route.snapshot.paramMap.get('id');
    this.breadcrumbItems.set(studentFormBreadcrumb(!!id));

    if (id) {
      this.isEdit.set(true);
      this.studentId = id;
      this.loadStudent(id);
    }
  }

  onSave(): void {
    const isEdit = this.isEdit();

    this.confirmService.confirm({
      message: isEdit
        ? '¿Está seguro de actualizar el período académico?'
        : '¿Está seguro de registrar el nuevo período académico?',
      accept: () => this.doSave(),
    });
  }

  private doSave(): void {
    const dto = this.form.value;

    const request$ = this.isEdit()
      ? this.studentService.update(this.studentId, dto)
      : this.studentService.create(dto);

    request$.subscribe({
      next: (res: any) => {
        this.messageService.add({
          severity: 'success',
          summary: this.isEdit() ? 'Actualizado' : 'Registrado',
          detail: res.message,
        });
        this.goBack();
      },
      error: (err) => handleApiError(this.messageService, err),
    });
  }

  onCancel(): void {
    this.goBack();
  }

  goBack(): void {
    this.router.navigate(['/enrollment/student']);
  }

  private loadStudent(id: string): void {
    this.studentService.findOne(id).subscribe({
      next: (res) => {
        const p = res.data;
        this.form.patchValue({
          documentType: p.documentType,
          documentNumber: p.documentNumber,
          name: p.name,
          firstName: p.firstName,
          lastName: p.lastName,
          birthDate: new Date(p.birthDate),
        });
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo cargar el período',
        });
      },
    });
  }

  hasError(controlName: string, error: string): boolean {
    return hasFormError(this.form, controlName, error);
  }
}
