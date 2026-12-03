import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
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
import { SectionDto } from '../../../core/dtos/responses/section.dto';
import { SectionService } from '../../../core/services/section.service';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ConfirmDialogConfig } from '../../../shared/components/confirm-dialog/confirm-dialog.config';
import { createDialogState } from '../../../shared/components/confirm-dialog/dialog-state.factory';
import { DialogState } from '../../../shared/components/confirm-dialog/dialog-state.interface';
import { showSuccess } from '../../../utils/message.util';
import { SectionTable } from './components/section-table/section-table';

@Component({
  selector: 'app-section',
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
    SectionTable,
  ],
  templateUrl: './section.html',
  styleUrl: './section.scss',
})
export class Section {
  private readonly sectionService = inject(SectionService);
  private readonly messageService = inject(MessageService);
  private readonly router = inject(Router);

  breadcrumbHome = { icon: 'pi pi-home', label: 'Estructura Académica', to: '/' };
  breadcrumbItems = [{ label: 'Gestión de Secciones' }];

  rows = 25;
  page = 1;
  items = signal<SectionDto[]>([]);
  loading = signal(false);
  totalRecords = signal(0);
  totalPages = signal(1);

  dialog = signal<DialogState>(createDialogState());

  ngOnInit(): void {
    this.loadGrid();
  }

  loadGrid(page = this.page, limit = this.rows): void {
    this.loading.set(true);

    this.sectionService.findAll({ page, limit }).subscribe({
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
    this.router.navigate(['/academic-structure/section/new']);
  }

  onEditRow(dto: SectionDto): void {
    this.router.navigate(['/academic-structure/section/edit', dto.id]);
  }

  onDeleteRow(dto: SectionDto): void {
    this.openDeleteDialog(dto);
  }

  onChangeStatusRow(dto: SectionDto): void {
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

  private openDeleteDialog(dto: SectionDto): void {
    this.openDialog(
      {
        title: 'Confirmar Eliminación',
        message: `¿Eliminar la institución "${dto.name}"?`,
        confirmLabel: 'Eliminar',
        confirmSeverity: 'danger',
      },
      () => this.delete(dto),
    );
  }

  private openStatusDialog(dto: SectionDto): void {
    this.openDialog(
      {
        title: 'Confirmar Cambio de Estado',
        message: `¿Cambiar estado de la institución "${dto.name}"?`,
        confirmLabel: 'Actualizar Estado',
      },
      () => this.changeStatus(dto),
    );
  }

  private openDialog(config: ConfirmDialogConfig, action: () => void): void {
    this.dialog.set({ visible: true, reason: '', config, action });
  }

  private delete(dto: SectionDto): void {
    const reason = this.dialog().reason;
    this.sectionService.deleteById(dto.id, { reason }).subscribe(({ message }: any) => {
      this.loadGrid();
      showSuccess(this.messageService, message);
    });
  }

  private changeStatus(dto: SectionDto): void {
    const status = dto.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    const reason = this.dialog().reason;
    this.sectionService.updateStatus(dto.id, { status, reason }).subscribe(({ message }: any) => {
      this.loadGrid();
      showSuccess(this.messageService, message);
    });
  }
}
