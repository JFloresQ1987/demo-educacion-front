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
import { CampusDto } from '../../../core/dtos/responses/campus.dto';
import { CampusService } from '../../../core/services/campus.service';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ConfirmDialogConfig } from '../../../shared/components/confirm-dialog/confirm-dialog.config';
import { createDialogState } from '../../../shared/components/confirm-dialog/dialog-state.factory';
import { DialogState } from '../../../shared/components/confirm-dialog/dialog-state.interface';
import { showSuccess } from '../../../utils/message.util';
import { CampusTable } from './components/campus-table/campus-table';
import { handleApiError } from '../../../shared/utils/api-error.util';

@Component({
  selector: 'app-campus',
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
    CampusTable,
  ],
  templateUrl: './campus.html',
  styleUrl: './campus.scss',
})
export class Campus {
  private readonly campusService = inject(CampusService);
  private readonly messageService = inject(MessageService);
  private readonly router = inject(Router);

  breadcrumbHome = { icon: 'pi pi-home', label: 'Estructura Académica', to: '/' };
  breadcrumbItems = [{ label: 'Gestión de Sedes' }];

  rows = 25;
  page = 1;
  items = signal<CampusDto[]>([]);
  loading = signal(false);
  totalRecords = signal(0);
  totalPages = signal(1);

  dialog = signal<DialogState>(createDialogState());

  ngOnInit(): void {
    this.loadGrid();
  }

  loadGrid(page = this.page, limit = this.rows): void {
    this.loading.set(true);

    this.campusService.findAll({ page, limit }).subscribe({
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
    this.router.navigate(['/academic-structure/campus/new']);
  }

  onEditRow(dto: CampusDto): void {
    this.router.navigate(['/academic-structure/campus/edit', dto.id]);
  }

  onDeleteRow(dto: CampusDto): void {
    this.openDeleteDialog(dto);
  }

  onChangeStatusRow(dto: CampusDto): void {
    this.openStatusDialog(dto);
  }

  onChangeMainRow(dto: CampusDto): void {
    this.openMainDialog(dto);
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

  private openDeleteDialog(dto: CampusDto): void {
    this.openDialog(
      {
        title: 'Confirmar Eliminación',
        message: `¿Eliminar el período "${dto.name}"?`,
        confirmLabel: 'Eliminar',
        confirmSeverity: 'danger',
      },
      () => this.delete(dto),
    );
  }

  private openStatusDialog(dto: CampusDto): void {
    this.openDialog(
      {
        title: 'Confirmar Cambio de Estado',
        message: `¿Cambiar estado del período "${dto.name}"?`,
        confirmLabel: 'Actualizar Estado',
      },
      () => this.changeStatus(dto),
    );
  }

  private openMainDialog(dto: CampusDto): void {
    this.openDialog(
      {
        title: 'Confirmar Cambio de Sede Principal',
        message: `¿Cambiar estado de la sede "${dto.name}"?`,
        confirmLabel: 'Actualizar Sede',
      },
      () => this.changeMain(dto),
    );
  }

  private openDialog(config: ConfirmDialogConfig, action: () => void): void {
    this.dialog.set({ visible: true, reason: '', config, action });
  }

  private delete(dto: CampusDto): void {
    const reason = this.dialog().reason;
    this.campusService.deleteById(dto.id, { reason }).subscribe(({ message }: any) => {
      this.loadGrid();
      showSuccess(this.messageService, message);
    });
  }

  // private changeStatus(dto: CampusDto): void {
  //   const status = dto.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
  //   const reason = this.dialog().reason;
  //   this.campusService.updateStatus(dto.id, { status, reason }).subscribe(({ message }: any) => {
  //     this.loadGrid();
  //     showSuccess(this.messageService, message);
  //   });
  // }

  private changeStatus(dto: CampusDto): void {
    const status = dto.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    const reason = this.dialog().reason;
    this.campusService.updateStatus(dto.id, { status, reason }).subscribe({
      next: ({ message }: any) => {
        this.loadGrid();
        showSuccess(this.messageService, message);
      },
      error: (err) => handleApiError(this.messageService, err),
    });
  }

  // private changeMain(dto: CampusDto): void {
  //   const isMain = !dto.isMain;
  //   const reason = this.dialog().reason;
  //   this.campusService.updateMain(dto.id, { isMain, reason }).subscribe(({ message }: any) => {
  //     this.loadGrid();
  //     showSuccess(this.messageService, message);
  //   });
  // }

  private changeMain(dto: CampusDto): void {
    const isMain = !dto.isMain;
    const reason = this.dialog().reason;
    this.campusService.updateMain(dto.id, { isMain, reason }).subscribe({
      next: ({ message }: any) => {
        this.loadGrid();
        showSuccess(this.messageService, message);
      },
      error: (err) => handleApiError(this.messageService, err),
    });
  }
}
