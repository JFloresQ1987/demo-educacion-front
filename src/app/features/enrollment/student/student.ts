import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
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
import { StudentDto } from '../../../core/dtos/responses/student.dto';
import { StudentService } from '../../../core/services/student.service';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ConfirmDialogConfig } from '../../../shared/components/confirm-dialog/confirm-dialog.config';
import { createDialogState } from '../../../shared/components/confirm-dialog/dialog-state.factory';
import { DialogState } from '../../../shared/components/confirm-dialog/dialog-state.interface';
import { showSuccess } from '../../../utils/message.util';
import { StudentTable } from './components/student-table/student-table';

@Component({
  selector: 'app-student',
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
    StudentTable,
  ],
  templateUrl: './student.html',
  styleUrl: './student.scss',
})
export class Student implements OnInit {
  private readonly studentService = inject(StudentService);
  private readonly messageService = inject(MessageService);
  private readonly router = inject(Router);

  breadcrumbHome = { icon: 'pi pi-home', label: 'Matrículas', to: '/' };
  breadcrumbItems = [{ label: 'Gestión de Estudiantes' }];

  rows = 25;
  page = 1;
  items = signal<StudentDto[]>([]);
  loading = signal(false);
  totalRecords = signal(0);
  totalPages = signal(1);

  dialog = signal<DialogState>(createDialogState());

  ngOnInit(): void {
    this.loadGrid();
  }

  loadGrid(page = this.page, limit = this.rows): void {
    this.loading.set(true);

    this.studentService.findAll({ page, limit }).subscribe({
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
    this.router.navigate(['/enrollment/student/new']);
  }

  onEditRow(dto: StudentDto): void {
    this.router.navigate(['/enrollment/student/edit', dto.id]);
  }

  onDeleteRow(dto: StudentDto): void {
    this.openDeleteDialog(dto);
  }

  onChangeStatusRow(dto: StudentDto): void {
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

  private openDeleteDialog(dto: StudentDto): void {
    this.openDialog(
      {
        title: 'Confirmar Eliminación',
        message: `¿Eliminar al estudiante "${dto.name}"?`,
        confirmLabel: 'Eliminar',
        confirmSeverity: 'danger',
      },
      () => this.delete(dto),
    );
  }

  private openStatusDialog(dto: StudentDto): void {
    this.openDialog(
      {
        title: 'Confirmar Cambio de Estado',
        message: `¿Cambiar estado del estudiante "${dto.name}"?`,
        confirmLabel: 'Actualizar Estado',
      },
      () => this.changeStatus(dto),
    );
  }

  private openDialog(config: ConfirmDialogConfig, action: () => void): void {
    this.dialog.set({ visible: true, reason: '', config, action });
  }

  private delete(dto: StudentDto): void {
    const reason = this.dialog().reason;
    this.studentService.deleteById(dto.id, { reason }).subscribe(({ message }: any) => {
      this.loadGrid();
      showSuccess(this.messageService, message);
    });
  }

  private changeStatus(dto: StudentDto): void {
    const status = dto.status === 'ACTIVE' ? 'WITHDRAWN' : 'ACTIVE';
    const reason = this.dialog().reason;
    this.studentService.updateStatus(dto.id, { status, reason }).subscribe(({ message }: any) => {
      this.loadGrid();
      showSuccess(this.messageService, message);
    });
  }
}
