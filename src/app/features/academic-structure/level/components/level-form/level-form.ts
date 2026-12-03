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
import { createLevelForm } from '../../../../../core/forms/level-form.factory';
import { LevelService } from '../../../../../core/services/level.service';
import { ConfirmService } from '../../../../../shared/services/confirm.service';
import { handleApiError } from '../../../../../shared/utils/api-error.util';
import { levelFormBreadcrumb } from '../../../../../shared/utils/breadcrumb.util';
import { hasFormError } from '../../../../../shared/utils/form-error.util';

@Component({
  selector: 'app-level-form',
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
  templateUrl: './level-form.html',
  styleUrl: './level-form.scss',
})
export class LevelForm implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly levelService = inject(LevelService);
  private readonly confirmService = inject(ConfirmService);
  private readonly messageService = inject(MessageService);

  private levelId!: string;
  breadcrumbHome = { icon: 'pi pi-home', label: 'Sede', to: '/' };
  breadcrumbItems = signal<any[]>([]);

  isEdit = signal(false);
  form!: FormGroup;

  ngOnInit(): void {
    this.form = createLevelForm(this.fb);

    const id = this.route.snapshot.paramMap.get('id');
    this.breadcrumbItems.set(levelFormBreadcrumb(!!id));

    if (id) {
      this.isEdit.set(true);
      this.levelId = id;
      this.loadLevel(id);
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
      ? this.levelService.update(this.levelId, dto)
      : this.levelService.create(dto);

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
    this.router.navigate(['/academic-structure/level']);
  }

  private loadLevel(id: string): void {
    this.levelService.findOne(id).subscribe({
      next: (res) => {
        const p = res.data;
        this.form.patchValue({
          name: p.name,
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

  hasError(controlName: string, error: string): boolean {
    return hasFormError(this.form, controlName, error);
  }
}
