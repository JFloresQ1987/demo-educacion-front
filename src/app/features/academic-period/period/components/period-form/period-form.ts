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
import { createPeriodForm } from '../../../../../core/forms/period-form.factory';
import { PeriodService } from '../../../../../core/services/period.service';
import { ConfirmService } from '../../../../../shared/services/confirm.service';
import { handleApiError } from '../../../../../shared/utils/api-error.util';
import { periodFormBreadcrumb } from '../../../../../shared/utils/breadcrumb.util';
import { hasFormError } from '../../../../../shared/utils/form-error.util';

@Component({
  selector: 'app-period-form',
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
  templateUrl: './period-form.html',
  styleUrl: './period-form.scss',
})
export class PeriodForm implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly periodService = inject(PeriodService);
  private readonly confirmService = inject(ConfirmService);
  private readonly messageService = inject(MessageService);

  private periodId!: string;
  breadcrumbHome = { icon: 'pi pi-home', label: 'Período Académico', to: '/' };
  breadcrumbItems = signal<any[]>([]);
  isEdit = signal(false);
  minFecha?: Date;
  maxFecha?: Date;
  form!: FormGroup;

  ngOnInit(): void {
    this.form = createPeriodForm(this.fb);

    this.form.get('year')!.valueChanges.subscribe((year) => {
      if (year) this.syncDatesWithYear(year);
    });

    const id = this.route.snapshot.paramMap.get('id');
    this.breadcrumbItems.set(periodFormBreadcrumb(!!id));

    if (id) {
      this.isEdit.set(true);
      this.periodId = id;
      this.loadPeriod(id);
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
      ? this.periodService.update(this.periodId, dto)
      : this.periodService.create(dto);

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
    this.router.navigate(['/academic-period/period']);
  }

  private loadPeriod(id: string): void {
    this.periodService.findOne(id).subscribe({
      next: (res) => {
        const p = res.data;
        this.form.patchValue({
          name: p.name,
          year: p.year,
          startDate: new Date(p.startDate!),
          endDate: new Date(p.endDate!),
          // reason: p.reason,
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

  private syncDatesWithYear(year: number): void {
    this.form.patchValue({
      startDate: new Date(year, 0, 1),
      endDate: new Date(year, 11, 31),
    });
  }

  hasError(controlName: string, error: string): boolean {
    return hasFormError(this.form, controlName, error);
  }
}
