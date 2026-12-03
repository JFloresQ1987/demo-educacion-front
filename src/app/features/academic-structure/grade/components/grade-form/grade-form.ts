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
import { LevelDto } from '../../../../../core/dtos/responses/level.dto';
import { createGradeForm } from '../../../../../core/forms/grade-form.factory';
import { GradeService } from '../../../../../core/services/grade.service';
import { LevelService } from '../../../../../core/services/level.service';
import { ConfirmService } from '../../../../../shared/services/confirm.service';
import { handleApiError } from '../../../../../shared/utils/api-error.util';
import { gradeFormBreadcrumb } from '../../../../../shared/utils/breadcrumb.util';
import { hasFormError } from '../../../../../shared/utils/form-error.util';

@Component({
  selector: 'app-grade-form',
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
  templateUrl: './grade-form.html',
  styleUrl: './grade-form.scss',
})
export class GradeForm implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly gradeService = inject(GradeService);
  private readonly confirmService = inject(ConfirmService);
  private readonly messageService = inject(MessageService);
  private readonly levelService = inject(LevelService);

  private gradeId!: string;
  breadcrumbHome = { icon: 'pi pi-home', label: 'Sede', to: '/' };
  breadcrumbItems = signal<any[]>([]);
  levels = signal<LevelDto[]>([]);

  isEdit = signal(false);
  form!: FormGroup;

  ngOnInit(): void {
    this.form = createGradeForm(this.fb);

    this.loadLevels();

    const id = this.route.snapshot.paramMap.get('id');
    this.breadcrumbItems.set(gradeFormBreadcrumb(!!id));

    if (id) {
      this.isEdit.set(true);
      this.gradeId = id;
      this.loadGrade(id);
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
      ? this.gradeService.update(this.gradeId, dto)
      : this.gradeService.create(dto);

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
    this.router.navigate(['/academic-structure/grade']);
  }

  private loadGrade(id: string): void {
    this.gradeService.findOne(id).subscribe({
      next: (res) => {
        const p = res.data;
        this.form.patchValue({
          name: p.name,
          levelId: p.levelId,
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

  private loadLevels(): void {
    this.levelService.findAllForSelect().subscribe({
      next: (res: any) => {
        this.levels.set(res.data);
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
