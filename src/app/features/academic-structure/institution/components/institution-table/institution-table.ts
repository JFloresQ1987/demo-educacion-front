import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { InstitutionDto } from '../../../../../core/dtos/responses/institution.dto';

@Component({
  selector: 'app-institution-table',
  imports: [
    CommonModule,
    TableModule,
    IconFieldModule,
    InputIconModule,
    ButtonModule,
    TagModule,
    TooltipModule,
  ],
  templateUrl: './institution-table.html',
  styleUrl: './institution-table.scss',
})
export class InstitutionTable {
  @Input({ required: true }) items!: InstitutionDto[];
  @Input({ required: true }) loading!: boolean;
  @Input({ required: true }) totalRecords!: number;
  @Input({ required: true }) rows!: number;
  @Input({ required: true }) page!: number;

  @Output() edit = new EventEmitter<InstitutionDto>();
  @Output() remove = new EventEmitter<InstitutionDto>();
  @Output() toggleStatus = new EventEmitter<InstitutionDto>();
  @Output() pageChange = new EventEmitter<{ first: number; rows: number }>();

  onLazyLoad(event: any) {
    this.pageChange.emit({
      first: event.first,
      rows: event.rows,
    });
  }

  getSeverity(status: InstitutionDto['status']) {
    return status === 'ACTIVE' ? 'success' : 'secondary';
  }
}
