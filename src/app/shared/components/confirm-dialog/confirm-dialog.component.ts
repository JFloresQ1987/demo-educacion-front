import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { TextareaModule } from 'primeng/textarea';
import { ConfirmDialogConfig } from './confirm-dialog.config';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, DialogModule, ButtonModule, TextareaModule],
  template: `
    <p-dialog
      [header]="config.title"
      [modal]="true"
      [visible]="visible"
      (onHide)="cancel.emit()"
      [style]="{ width: '30rem' }"
    >
      <span class="p-text-secondary block mb-4">
        {{ config.message }}
      </span>

      <div *ngIf="config.requireReason !== false" class="flex flex-col gap-2 mb-6">
        <label class="font-semibold"> Comentario <span class="text-red-500">*</span> </label>

        <textarea
          pTextarea
          rows="4"
          class="p-inputtext w-full"
          placeholder="Ingrese un comentario"
          [ngModel]="reason"
          (ngModelChange)="reasonChange.emit($event)"
          style="resize: none"
        ></textarea>
      </div>

      <div class="flex justify-end gap-2">
        <p-button
          label="Cancelar"
          severity="secondary"
          [icon]="config.cancelIcon ?? 'pi pi-times'"
          (click)="cancel.emit()"
        />

        <p-button
          [label]="config.confirmLabel ?? 'Confirmar'"
          [severity]="config.confirmSeverity ?? 'primary'"
          [icon]="config.confirmIcon ?? 'pi pi-check'"
          [disabled]="config.requireReason !== false && !reason"
          (click)="confirm.emit()"
        />
      </div>
    </p-dialog>
  `,
})
export class ConfirmDialogComponent {
  @Input() visible = false;
  @Input() reason = '';

  @Input() config: ConfirmDialogConfig = {
    title: 'Confirmación',
    message: '¿Está seguro de realizar esta acción?',
    confirmLabel: 'Confirmar',
    confirmSeverity: 'info',
    requireReason: true,
  };

  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
  @Output() reasonChange = new EventEmitter<string>();
}
