import { Component, OnInit, inject, signal, computed, DestroyRef } from '@angular/core';

import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { finalize } from 'rxjs';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { DatePickerModule } from 'primeng/datepicker';
import { SelectModule } from 'primeng/select';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import {
  PaymentMethod,
  PaymentVoucherConfig,
  PaymentVoucherResponse,
  CreatePaymentVoucherRequest,
} from '../../models/payment-voucher.model';

import { PaymentVoucherService } from '../../services/payment-voucher.service';
import { FieldsetModule } from 'primeng/fieldset';

interface DetailControls {
  quantity: FormControl<number>;
  description: FormControl<string>;
  unitPrice: FormControl<number | null>;
}

@Component({
  selector: 'app-payment-voucher',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    InputNumberModule,
    DatePickerModule,
    SelectModule,
    TableModule,
    ToastModule,
    FieldsetModule,
  ],
  providers: [MessageService],
  templateUrl: './payment-voucher.component.html',
  styleUrl: './payment-voucher.component.scss',
})
export class PaymentVoucherComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(PaymentVoucherService);
  private readonly messageService = inject(MessageService);
  private readonly destroyRef = inject(DestroyRef);

  readonly loading = signal(false);
  readonly searchingStudent = signal(false);
  readonly printing = signal(false);

  readonly studentName = signal('');
  readonly companyName = signal('');
  readonly companyRuc = signal('');
  readonly voucherNumber = signal('');

  readonly activeRowIndex = signal<number | null>(null);

  readonly savedVoucher = signal<PaymentVoucherResponse | null>(null);

  //   readonly paymentMethods = [
  //     { label: 'Efectivo', value: 'CASH' },
  //     { label: 'Transferencia', value: 'TRANSFER' },
  //     { label: 'Tarjeta', value: 'CARD' },
  //     { label: 'Depósito', value: 'DEPOSIT' },
  //   ];

  readonly paymentMethods: { label: string; value: PaymentMethod }[] = [
    { label: 'Efectivo', value: 'CASH' },
    { label: 'Transferencia', value: 'TRANSFER' },
    { label: 'Tarjeta', value: 'CARD' },
    { label: 'Depósito', value: 'DEPOSIT' },
  ];

  readonly details = new FormArray<FormGroup<DetailControls>>([this.createDetail()]);

  readonly form = this.fb.group({
    // studentDni: this.fb.control('', [Validators.required, Validators.pattern(/^\d{8}$/)]),
    studentDni: this.fb.nonNullable.control('', [
      Validators.required,
      Validators.pattern(/^\d{8}$/),
    ]),
    issueDate: this.fb.control<Date | null>(new Date(), Validators.required),
    // paymentMethod: this.fb.control<PaymentMethod>('CASH', Validators.required),
    paymentMethod: this.fb.nonNullable.control<PaymentMethod>('CASH', Validators.required),
    details: this.details,
  });

  readonly total = signal(0);

  readonly formattedTotal = computed(() => this.total().toFixed(2));

  ngOnInit(): void {
    this.calculateTotal();
    this.observeDetails();
    this.loadConfiguration();
  }

  private loadConfiguration(): void {
    this.service.getConfiguration().subscribe({
      next: (response) => {
        const config = response.data;
        this.companyName.set(config.companyName);
        this.companyRuc.set(config.companyRuc);
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo cargar la configuración institucional',
        });
      },
    });
  }

  private observeDetails(): void {
    this.form.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.calculateTotal();
    });
  }

  private createDetail(): FormGroup<DetailControls> {
    return new FormGroup<DetailControls>({
      quantity: new FormControl(1, {
        nonNullable: true,
        validators: [Validators.required, Validators.min(1), Validators.pattern(/^\d+$/)],
      }),
      description: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.maxLength(250)],
      }),
      unitPrice: new FormControl<number | null>(null, [Validators.required, Validators.min(0.01)]),
    });
  }

  getDetailAmount(index: number): number {
    const detail = this.details.at(index);

    const quantity = detail.controls.quantity.value;
    const unitPrice = detail.controls.unitPrice.value ?? 0;

    return Math.round(quantity * unitPrice * 100) / 100;
  }

  private calculateTotal(): void {
    const total = this.details.controls.reduce(
      (sum, detail, index) => sum + this.getDetailAmount(index),
      0,
    );

    this.total.set(Math.round(total * 100) / 100);
  }

  addDetail(): void {
    if (this.savedVoucher()) {
      return;
    }

    this.details.push(this.createDetail());

    this.activeRowIndex.set(this.details.length - 1);

    this.calculateTotal();
  }

  removeDetail(index: number): void {
    if (this.savedVoucher()) {
      return;
    }

    if (this.details.length === 1) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Debe existir al menos un concepto de pago',
      });

      return;
    }

    this.details.removeAt(index);
    this.activeRowIndex.set(null);

    this.calculateTotal();
  }

  setActiveRow(index: number): void {
    this.activeRowIndex.set(index);
  }

  searchStudent(): void {
    const dniControl = this.form.controls.studentDni;

    dniControl.markAsTouched();

    if (dniControl.invalid) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Validación',
        detail: 'El DNI ingresado no es válido',
      });

      return;
    }

    this.searchingStudent.set(true);

    this.studentName.set('');
    this.savedVoucher.set(null);
    this.voucherNumber.set('');

    const dni = dniControl.value?.trim();

    if (!dni) {
      return;
    }

    this.service
      .findStudentByDni(dni)
      .pipe(finalize(() => this.searchingStudent.set(false)))
      .subscribe({
        next: (response) => {
          const student = response.data;

          this.studentName.set(student.fullName);

          this.messageService.add({
            severity: 'success',
            summary: 'Estudiante encontrado',
            detail: student.fullName,
          });
        },
        error: (error) => {
          this.studentName.set('');

          this.messageService.add({
            severity: 'error',
            summary: 'DNI inválido',
            detail: error.error?.message ?? 'El DNI ingresado no es válido',
          });
        },
      });
  }

  private validateDetails(): boolean {
    let valid = true;

    this.details.controls.forEach((detail) => {
      detail.markAllAsTouched();

      const quantity = detail.controls.quantity;
      const description = detail.controls.description;
      const unitPrice = detail.controls.unitPrice;

      if (quantity.invalid || !Number.isInteger(quantity.value) || quantity.value <= 0) {
        this.messageService.add({
          severity: 'error',
          summary: 'Cantidad inválida',
          detail: 'La cantidad ingresada no corresponde',
        });

        valid = false;
        return;
      }

      if (description.invalid || !description.value.trim()) {
        this.messageService.add({
          severity: 'error',
          summary: 'Descripción requerida',
          detail: 'Ingrese la descripción del concepto de pago',
        });

        valid = false;
        return;
      }

      if (
        unitPrice.invalid ||
        unitPrice.value === null ||
        !Number.isFinite(unitPrice.value) ||
        unitPrice.value <= 0
      ) {
        this.messageService.add({
          severity: 'error',
          summary: 'Precio inválido',
          detail: 'El precio unitario no es válido',
        });

        valid = false;
      }
    });

    return valid;
  }

  saveAndPrint(): void {
    if (this.savedVoucher()) {
      this.printVoucher();
      return;
    }

    if (!this.studentName()) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Validación',
        detail: 'Primero debe consultar un estudiante',
      });

      return;
    }

    if (this.form.controls.issueDate.invalid || this.form.controls.paymentMethod.invalid) {
      this.form.markAllAsTouched();

      return;
    }

    if (!this.validateDetails()) {
      return;
    }

    if (this.total() <= 0) {
      this.messageService.add({
        severity: 'error',
        summary: 'Validación',
        detail: 'El total del comprobante debe ser mayor a cero',
      });

      return;
    }

    const date = this.form.controls.issueDate.value;

    if (!date) {
      return;
    }

    const request: CreatePaymentVoucherRequest = {
      studentDni: this.form.controls.studentDni.value,
      issueDate: this.formatDate(date),
      paymentMethod: this.form.controls.paymentMethod.value,
      details: this.details.controls.map((detail) => ({
        quantity: detail.controls.quantity.value,
        description: detail.controls.description.value.trim(),
        unitPrice: detail.controls.unitPrice.value ?? 0,
      })),
    };

    this.loading.set(true);

    this.service
      .create(request)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          const voucher = response.data;

          this.savedVoucher.set(voucher);
          this.voucherNumber.set(voucher.voucherNumber);

          this.messageService.add({
            severity: 'success',
            summary: 'Comprobante registrado',
            detail: response.message,
          });

          setTimeout(() => this.printVoucher(), 300);
        },
        error: (error) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: error.error?.message ?? 'No se pudo registrar el comprobante',
          });
        },
      });
  }

  private formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  printVoucher(): void {
    if (!this.savedVoucher()) {
      return;
    }

    this.printing.set(true);

    window.print();

    this.printing.set(false);
  }

  reset(): void {
    if (this.loading()) {
      return;
    }

    this.form.reset({
      studentDni: '',
      issueDate: new Date(),
      paymentMethod: 'CASH',
    });

    this.details.clear();
    this.details.push(this.createDetail());

    this.studentName.set('');
    this.voucherNumber.set('');
    this.savedVoucher.set(null);

    this.activeRowIndex.set(null);
    this.total.set(0);
  }

  getPaymentMethodLabel(value: PaymentMethod): string {
    return this.paymentMethods.find((method) => method.value === value)?.label ?? value;
  }
}
