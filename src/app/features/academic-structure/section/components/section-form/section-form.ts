import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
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
import { createSectionForm } from '../../../../../core/forms/section-form.factory';
import { GradeService } from '../../../../../core/services/grade.service';
import { SectionService } from '../../../../../core/services/section.service';
import { ConfirmService } from '../../../../../shared/services/confirm.service';
import { handleApiError } from '../../../../../shared/utils/api-error.util';
import { sectionFormBreadcrumb } from '../../../../../shared/utils/breadcrumb.util';
import { hasFormError } from '../../../../../shared/utils/form-error.util';

@Component({
  selector: 'app-section-form',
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
  templateUrl: './section-form.html',
  styleUrl: './section-form.scss',
})
export class SectionForm implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly sectionService = inject(SectionService);
  private readonly confirmService = inject(ConfirmService);
  private readonly messageService = inject(MessageService);
  private readonly gradeService = inject(GradeService);

  private sectionId!: string;
  breadcrumbHome = { icon: 'pi pi-home', label: 'Sede', to: '/' };
  breadcrumbItems = signal<any[]>([]);
  grades = signal<GradeDto[]>([]);

  isEdit = signal(false);
  form!: FormGroup;

  ngOnInit(): void {
    this.form = createSectionForm(this.fb);

    this.loadGrades();

    const id = this.route.snapshot.paramMap.get('id');
    this.breadcrumbItems.set(sectionFormBreadcrumb(!!id));

    if (id) {
      this.isEdit.set(true);
      this.sectionId = id;
      this.loadSection(id);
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
    const raw = this.form.value;

    const dto = {
      ...raw,
      capacity: Number(raw.capacity),
    };

    const request$ = this.isEdit()
      ? this.sectionService.update(this.sectionId, dto)
      : this.sectionService.create(dto);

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
    this.router.navigate(['/academic-structure/section']);
  }

  private loadSection(id: string): void {
    this.sectionService.findOne(id).subscribe({
      next: (res) => {
        const p = res.data;
        this.form.patchValue({
          name: p.name,
          // capacity: p.capacity,
          capacity: Number(p.capacity),
          gradeId: p.gradeId,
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
