import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { CampusDto } from '../../../../../core/dtos/responses/campus.dto';

@Component({
  selector: 'app-campus-table',
  imports: [
    CommonModule,
    TableModule,
    IconFieldModule,
    InputIconModule,
    ButtonModule,
    TagModule,
    TooltipModule,
  ],
  templateUrl: './campus-table.html',
  styleUrl: './campus-table.scss',
})
export class CampusTable {
  @Input({ required: true }) items!: CampusDto[];
  @Input({ required: true }) loading!: boolean;
  @Input({ required: true }) totalRecords!: number;
  @Input({ required: true }) rows!: number;
  @Input({ required: true }) page!: number;

  @Output() edit = new EventEmitter<CampusDto>();
  @Output() remove = new EventEmitter<CampusDto>();
  @Output() toggleStatus = new EventEmitter<CampusDto>();
  @Output() toggleMain = new EventEmitter<CampusDto>();
  @Output() pageChange = new EventEmitter<{ first: number; rows: number }>();

  onLazyLoad(event: any) {
    this.pageChange.emit({
      first: event.first,
      rows: event.rows,
    });
  }

  getSeverity(status: CampusDto['status']) {
    return status === 'ACTIVE' ? 'success' : 'secondary';
  }
}
