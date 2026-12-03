import { CommonModule, DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { StudentDto } from '../../../../../core/dtos/responses/student.dto';

type TagSeverity = 'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast';

@Component({
  selector: 'app-student-table',
  imports: [
    CommonModule,
    DatePipe,
    TableModule,
    IconFieldModule,
    InputIconModule,
    ButtonModule,
    TagModule,
    TooltipModule,
  ],
  templateUrl: './student-table.html',
  styleUrl: './student-table.scss',
})
export class StudentTable {
  @Input({ required: true }) items!: StudentDto[];
  @Input({ required: true }) loading!: boolean;
  @Input({ required: true }) totalRecords!: number;
  @Input({ required: true }) rows!: number;
  @Input({ required: true }) page!: number;

  @Output() edit = new EventEmitter<StudentDto>();
  @Output() remove = new EventEmitter<StudentDto>();
  @Output() toggleStatus = new EventEmitter<StudentDto>();
  @Output() pageChange = new EventEmitter<{ first: number; rows: number }>();

  onLazyLoad(event: any) {
    this.pageChange.emit({
      first: event.first,
      rows: event.rows,
    });
  }

  getSeverity(status: StudentDto['status']): TagSeverity {
    const severityMap: Record<StudentDto['status'], TagSeverity> = {
      ACTIVE: 'success',
      WITHDRAWN: 'warn',
      GRADUATED: 'info',
    };

    return severityMap[status] ?? 'secondary';
  }
}
