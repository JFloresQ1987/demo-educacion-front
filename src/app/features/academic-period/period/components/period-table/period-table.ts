import { CommonModule, DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { PeriodDto } from '../../../../../core/dtos/responses/period.dto';

@Component({
  selector: 'app-period-table',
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
  templateUrl: './period-table.html',
  styleUrl: './period-table.scss',
})
export class PeriodTable {
  @Input({ required: true }) items!: PeriodDto[];
  @Input({ required: true }) loading!: boolean;
  @Input({ required: true }) totalRecords!: number;
  @Input({ required: true }) rows!: number;
  @Input({ required: true }) page!: number;

  @Output() edit = new EventEmitter<PeriodDto>();
  @Output() remove = new EventEmitter<PeriodDto>();
  @Output() toggleStatus = new EventEmitter<PeriodDto>();
  @Output() pageChange = new EventEmitter<{ first: number; rows: number }>();

  onLazyLoad(event: any) {
    this.pageChange.emit({
      first: event.first,
      rows: event.rows,
    });
  }

  getSeverity(status: PeriodDto['status']) {
    return status === 'OPEN' ? 'success' : 'secondary';
  }
}
