import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { LevelDto } from '../../../../../core/dtos/responses/level.dto';

@Component({
  selector: 'app-level-table',
  imports: [
    CommonModule,
    TableModule,
    IconFieldModule,
    InputIconModule,
    ButtonModule,
    TagModule,
    TooltipModule,
  ],
  templateUrl: './level-table.html',
  styleUrl: './level-table.scss',
})
export class LevelTable {
  @Input({ required: true }) items!: LevelDto[];
  @Input({ required: true }) loading!: boolean;
  @Input({ required: true }) totalRecords!: number;
  @Input({ required: true }) rows!: number;
  @Input({ required: true }) page!: number;

  @Output() edit = new EventEmitter<LevelDto>();
  @Output() remove = new EventEmitter<LevelDto>();
  @Output() toggleStatus = new EventEmitter<LevelDto>();
  @Output() pageChange = new EventEmitter<{ first: number; rows: number }>();

  onLazyLoad(event: any) {
    this.pageChange.emit({
      first: event.first,
      rows: event.rows,
    });
  }

  getSeverity(status: LevelDto['status']) {
    return status === 'ACTIVE' ? 'success' : 'secondary';
  }
}
