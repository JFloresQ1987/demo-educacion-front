import { inject, Injectable } from '@angular/core';
import { ConfirmationService } from 'primeng/api';

export interface ConfirmOptions {
  header?: string;
  message?: string;
  accept: () => void;
  reject?: () => void;
}

@Injectable({ providedIn: 'root' })
export class ConfirmService {
  private readonly confirmationService = inject(ConfirmationService);

  confirm(options: ConfirmOptions): void {
    this.confirmationService.confirm({
      header: options.header ?? 'Confirmación',
      message: options.message ?? '¿Está seguro de realizar esta acción?',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí',
      rejectLabel: 'No',
      acceptButtonStyleClass: 'p-button-primary',
      rejectButtonStyleClass: 'p-button-secondary',
      accept: options.accept,
      reject: options.reject,
    });
  }
}
