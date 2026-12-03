import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { AutoFocusModule } from 'primeng/autofocus';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { FluidModule } from 'primeng/fluid';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { TooltipModule } from 'primeng/tooltip';
import { createInstitutionForm } from '../../../../../core/forms/institution-form.factory';
import { InstitutionService } from '../../../../../core/services/institution.service';
import { ConfirmService } from '../../../../../shared/services/confirm.service';
import { handleApiError } from '../../../../../shared/utils/api-error.util';
import { institutionFormBreadcrumb } from '../../../../../shared/utils/breadcrumb.util';
import { hasFormError } from '../../../../../shared/utils/form-error.util';

@Component({
  selector: 'app-institution-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    BreadcrumbModule,
    InputTextModule,
    ButtonModule,
    CardModule,
    FluidModule,
    TextareaModule,
    TooltipModule,
    AutoFocusModule,
  ],
  templateUrl: './institution-form.html',
  styleUrl: './institution-form.scss',
})
export class InstitutionForm implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly institutionService = inject(InstitutionService);
  private readonly confirmService = inject(ConfirmService);
  private readonly messageService = inject(MessageService);

  private institutionId!: string;
  breadcrumbHome = { icon: 'pi pi-home', label: 'Institución', to: '/' };
  breadcrumbItems = signal<any[]>([]);
  isEdit = signal(false);
  form!: FormGroup;

  ngOnInit(): void {
    this.form = createInstitutionForm(this.fb);

    const id = this.route.snapshot.paramMap.get('id');
    this.breadcrumbItems.set(institutionFormBreadcrumb(!!id));

    if (id) {
      this.isEdit.set(true);
      this.institutionId = id;
      this.loadInstitution(id);
    }
  }

  onSave(): void {
    const isEdit = this.isEdit();

    this.confirmService.confirm({
      message: isEdit
        ? '¿Está seguro de actualizar la institución?'
        : '¿Está seguro de registrar la nueva institución?',
      accept: () => this.doSave(),
    });
  }

  private doSave(): void {
    const dto = this.form.value;

    const request$ = this.isEdit()
      ? this.institutionService.update(this.institutionId, dto)
      : this.institutionService.create(dto);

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
    this.router.navigate(['/academic-structure/institution']);
  }

  private loadInstitution(id: string): void {
    this.institutionService.findOne(id).subscribe({
      next: (res) => {
        const p = res.data;
        this.form.patchValue({
          name: p.name,
          code: p.code,
          // reason: p.reason,
        });
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo cargar la institución',
        });
      },
    });
  }

  hasError(controlName: string, error: string): boolean {
    return hasFormError(this.form, controlName, error);
  }
}
