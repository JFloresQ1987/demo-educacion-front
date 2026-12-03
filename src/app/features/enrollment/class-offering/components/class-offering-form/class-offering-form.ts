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
import { SelectModule } from 'primeng/select';
import { TextareaModule } from 'primeng/textarea';
import { TooltipModule } from 'primeng/tooltip';
import { GradeDto } from '../../../../../core/dtos/responses/grade.dto';
import { createClassOfferingForm } from '../../../../../core/forms/class-offering-form.factory';
import { ClassOfferingService } from '../../../../../core/services/class-offering.service';
import { GradeService } from '../../../../../core/services/grade.service';
import { ConfirmService } from '../../../../../shared/services/confirm.service';
import { handleApiError } from '../../../../../shared/utils/api-error.util';
import { classOfferingFormBreadcrumb } from '../../../../../shared/utils/breadcrumb.util';
import { hasFormError } from '../../../../../shared/utils/form-error.util';

@Component({
  selector: 'app-class-offering-form',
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
  templateUrl: './class-offering-form.html',
  styleUrl: './class-offering-form.scss',
})
export class ClassOfferingForm implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly classOfferingService = inject(ClassOfferingService);
  private readonly confirmService = inject(ConfirmService);
  private readonly messageService = inject(MessageService);
  private readonly gradeService = inject(GradeService);

  private classOfferingId!: string;
  breadcrumbHome = { icon: 'pi pi-home', label: 'Clase', to: '/' };
  breadcrumbItems = signal<any[]>([]);
  grades = signal<GradeDto[]>([]);

  isEdit = signal(false);
  minFecha?: Date;
  maxFecha?: Date;
  form!: FormGroup;

  ngOnInit(): void {
    this.form = createClassOfferingForm(this.fb);

    this.loadGrades();

    const id = this.route.snapshot.paramMap.get('id');
    this.breadcrumbItems.set(classOfferingFormBreadcrumb(!!id));

    if (id) {
      this.isEdit.set(true);
      this.classOfferingId = id;
      this.loadClassOffering(id);
    }
  }

  onSave(): void {
    const isEdit = this.isEdit();

    this.confirmService.confirm({
      message: isEdit
        ? '¿Está seguro de actualizar la clase?'
        : '¿Está seguro de registrar la nueva clase?',
      accept: () => this.doSave(),
    });
  }

  private doSave(): void {
    const dto = this.form.value;

    const request$ = this.isEdit()
      ? this.classOfferingService.update(this.classOfferingId, dto)
      : this.classOfferingService.create(dto);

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
    this.router.navigate(['/enrollment/class-offering']);
  }

  private loadClassOffering(id: string): void {
    this.classOfferingService.findOne(id).subscribe({
      next: (res) => {
        const p = res.data;
        this.form.patchValue({
          periodId: p.periodId,
          periodName: p.periodName,
          levelId: p.levelId,
          levelName: p.levelName,
          gradeId: p.gradeId,
          gradeName: p.gradeName,
          sectionId: p.sectionId,
          sectionName: p.sectionName,
          capacity: p.capacity,
          // reason: p.reason,
        });
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo cargar la clase',
        });
      },
    });
  }

  private loadGrades(): void {
    this.gradeService.findAllForSelect().subscribe({
      next: (res: any) => {
        this.grades.set(res.data);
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
