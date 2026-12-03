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
import { createCampusForm } from '../../../../../core/forms/campus-form.factory';
import { CampusService } from '../../../../../core/services/campus.service';
import { ConfirmService } from '../../../../../shared/services/confirm.service';
import { handleApiError } from '../../../../../shared/utils/api-error.util';
import { campusFormBreadcrumb } from '../../../../../shared/utils/breadcrumb.util';
import { hasFormError } from '../../../../../shared/utils/form-error.util';
import { SelectModule } from 'primeng/select';
import { InstitutionService } from '../../../../../core/services/institution.service';
import { InstitutionDto } from '../../../../../core/dtos/responses/institution.dto';

@Component({
  selector: 'app-campus-form',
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
    SelectModule,
  ],
  templateUrl: './campus-form.html',
  styleUrl: './campus-form.scss',
})
export class CampusForm implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly campusService = inject(CampusService);
  private readonly confirmService = inject(ConfirmService);
  private readonly messageService = inject(MessageService);
  private readonly institutionService = inject(InstitutionService);

  private campusId!: string;
  breadcrumbHome = { icon: 'pi pi-home', label: 'Sede', to: '/' };
  breadcrumbItems = signal<any[]>([]);
  institutions = signal<InstitutionDto[]>([]);

  isEdit = signal(false);
  form!: FormGroup;

  ngOnInit(): void {
    this.form = createCampusForm(this.fb);

    this.loadInstitutions();

    const id = this.route.snapshot.paramMap.get('id');
    this.breadcrumbItems.set(campusFormBreadcrumb(!!id));

    if (id) {
      this.isEdit.set(true);
      this.campusId = id;
      this.loadCampus(id);
    }
  }

  onSave(): void {
    const isEdit = this.isEdit();

    this.confirmService.confirm({
      message: isEdit
        ? '¿Está seguro de actualizar la sede?'
        : '¿Está seguro de registrar la nueva sede?',
      accept: () => this.doSave(),
    });
  }

  private doSave(): void {
    const dto = this.form.value;

    const request$ = this.isEdit()
      ? this.campusService.update(this.campusId, dto)
      : this.campusService.create(dto);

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
    this.router.navigate(['/academic-structure/campus']);
  }

  private loadCampus(id: string): void {
    this.campusService.findOne(id).subscribe({
      next: (res) => {
        const p = res.data;
        this.form.patchValue({
          name: p.name,
          address: p.address,
          phone: p.phone,
          email: p.email,
          // isMain: p.isMain,
          institutionId: p.institutionId,
          // reason: p.reason,
        });
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo cargar la sede',
        });
      },
    });
  }

  private loadInstitutions(): void {
    this.institutionService.findAllForSelect().subscribe({
      next: (res: any) => {
        this.institutions.set(res.data);
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar las instituciones',
        });
      },
    });
  }

  hasError(controlName: string, error: string): boolean {
    return hasFormError(this.form, controlName, error);
  }
}
