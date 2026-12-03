import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { GradeDto } from '../../../../../core/dtos/responses/grade.dto';

@Component({
  selector: 'app-grade-table',
  imports: [
    CommonModule,
    TableModule,
    IconFieldModule,
    InputIconModule,
    ButtonModule,
    TagModule,
    TooltipModule,
  ],
  templateUrl: './grade-table.html',
  styleUrl: './grade-table.scss',
})
export class GradeTable {
  @Input({ required: true }) items!: GradeDto[];
  @Input({ required: true }) loading!: boolean;
  @Input({ required: true }) totalRecords!: number;
  @Input({ required: true }) rows!: number;
  @Input({ required: true }) page!: number;

  @Output() edit = new EventEmitter<GradeDto>();
  @Output() remove = new EventEmitter<GradeDto>();
  @Output() toggleStatus = new EventEmitter<GradeDto>();
  @Output() pageChange = new EventEmitter<{ first: number; rows: number }>();

  onLazyLoad(event: any) {
    this.pageChange.emit({
      first: event.first,
      rows: event.rows,
    });
  }

  getSeverity(status: GradeDto['status']) {
    return status === 'ACTIVE' ? 'success' : 'secondary';
  }
}
