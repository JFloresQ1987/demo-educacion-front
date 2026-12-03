import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { ToolbarModule } from 'primeng/toolbar';
import { TooltipModule } from 'primeng/tooltip';
import { ClassOfferingDto } from '../../../core/dtos/responses/class-offering.dto';
import { ClassOfferingService } from '../../../core/services/class-offering.service';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ConfirmDialogConfig } from '../../../shared/components/confirm-dialog/confirm-dialog.config';
import { createDialogState } from '../../../shared/components/confirm-dialog/dialog-state.factory';
import { DialogState } from '../../../shared/components/confirm-dialog/dialog-state.interface';
import { showSuccess } from '../../../utils/message.util';
import { ClassOfferingTable } from './components/class-offering-table/class-offering-table';

@Component({
  selector: 'app-class-offering',
  imports: [
    CommonModule,
    FormsModule,
    BreadcrumbModule,
    ButtonModule,
    TagModule,
    ToolbarModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    TooltipModule,
    ConfirmDialogComponent,
    ClassOfferingTable,
  ],
  templateUrl: './class-offering.html',
  styleUrl: './class-offering.scss',
})
export class ClassOffering implements OnInit {
  private readonly classOfferingService = inject(ClassOfferingService);
  private readonly messageService = inject(MessageService);
  private readonly router = inject(Router);

  breadcrumbHome = { icon: 'pi pi-home', label: 'Matrículas', to: '/' };
  breadcrumbItems = [{ label: 'Gestión de Matrículas' }];

  rows = 25;
  page = 1;
  items = signal<ClassOfferingDto[]>([]);
  loading = signal(false);
  totalRecords = signal(0);
  totalPages = signal(1);

  dialog = signal<DialogState>(createDialogState());

  ngOnInit(): void {
    this.loadGrid();
  }

  loadGrid(page = this.page, limit = this.rows): void {
    this.loading.set(true);

    this.classOfferingService.findAll({ page, limit }).subscribe({
      next: ({ data }) => {
        this.items.set(data.items);
        this.totalRecords.set(data.meta.total);
        this.page = data.meta.page;
        this.totalPages.set(Math.ceil(data.meta.total / this.rows));
      },
      complete: () => this.loading.set(false),
      error: () => this.loading.set(false),
    });
  }

  onPageChange({ first, rows }: { first: number; rows: number }) {
    const page = Math.floor(first / rows) + 1;
    this.page = page;
    this.rows = rows;
    this.loadGrid(page, rows);
  }

  onNewRow(): void {
    this.router.navigate(['/enrollment/class-offering/new']);
  }

  onEditRow(dto: ClassOfferingDto): void {
    this.router.navigate(['/enrollment/class-offering/edit', dto.id]);
  }

  onDeleteRow(dto: ClassOfferingDto): void {
    this.openDeleteDialog(dto);
  }

  onChangeStatusRow(dto: ClassOfferingDto): void {
    this.openStatusDialog(dto);
  }

  onDialogReasonChange(reason: string): void {
    this.dialog.update((d) => ({ ...d, reason }));
  }

  confirmDialog(): void {
    this.dialog().action?.();
    this.resetDialog();
  }

  resetDialog(): void {
    this.dialog.set(createDialogState());
  }

  private openDeleteDialog(dto: ClassOfferingDto): void {
    this.openDialog(
      {
        title: 'Confirmar Eliminación',
        message: `¿Eliminar el período "${dto.sectionName}"?`,
        confirmLabel: 'Eliminar',
        confirmSeverity: 'danger',
      },
      () => this.delete(dto),
    );
  }

  private openStatusDialog(dto: ClassOfferingDto): void {
    this.openDialog(
      {
        title: 'Confirmar Cambio de Estado',
        message: `¿Cambiar estado del período "${dto.sectionName}"?`,
        confirmLabel: 'Actualizar Estado',
      },
      () => this.changeStatus(dto),
    );
  }

  private openDialog(config: ConfirmDialogConfig, action: () => void): void {
    this.dialog.set({ visible: true, reason: '', config, action });
  }

  private delete(dto: ClassOfferingDto): void {
    const reason = this.dialog().reason;
    this.classOfferingService.deleteById(dto.id, { reason }).subscribe(({ message }: any) => {
      this.loadGrid();
      showSuccess(this.messageService, message);
    });
  }

  private changeStatus(dto: ClassOfferingDto): void {
    const status = dto.status === 'OPEN' ? 'CLOSED' : 'OPEN';
    const reason = this.dialog().reason;
    this.classOfferingService
      .updateStatus(dto.id, { status, reason })
      .subscribe(({ message }: any) => {
        this.loadGrid();
        showSuccess(this.messageService, message);
      });
  }
}
