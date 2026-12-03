import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { ClassOfferingDto } from '../../../../../core/dtos/responses/class-offering.dto';

@Component({
  selector: 'app-class-offering-table',
  imports: [
    CommonModule,
    TableModule,
    IconFieldModule,
    InputIconModule,
    ButtonModule,
    TagModule,
    TooltipModule,
  ],
  templateUrl: './class-offering-table.html',
  styleUrl: './class-offering-table.scss',
})
export class ClassOfferingTable {
  @Input({ required: true }) items!: ClassOfferingDto[];
  @Input({ required: true }) loading!: boolean;
  @Input({ required: true }) totalRecords!: number;
  @Input({ required: true }) rows!: number;
  @Input({ required: true }) page!: number;

  @Output() edit = new EventEmitter<ClassOfferingDto>();
  @Output() remove = new EventEmitter<ClassOfferingDto>();
  @Output() toggleStatus = new EventEmitter<ClassOfferingDto>();
  @Output() pageChange = new EventEmitter<{ first: number; rows: number }>();

  onLazyLoad(event: any) {
    this.pageChange.emit({
      first: event.first,
      rows: event.rows,
    });
  }

  getSeverity(status: ClassOfferingDto['status']) {
    return status === 'OPEN' ? 'success' : 'secondary';
  }
}
