import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { PeriodDto } from '../dtos/responses/period.dto';
import { PaginatedResponse } from '../dtos/pagination.model';
import { ApiResponse } from '../dtos/api-response.model';
import { CreatePeriodDto } from '../dtos/requests/create-period.dto';
import { DeletePeriodDto } from '../dtos/requests/delete-period.dto';
import { UpdatePeriodStatusDto } from '../dtos/requests/update-period-status.dto';
import { UpdatePeriodDto } from '../dtos/requests/update-period.dto';

@Injectable({ providedIn: 'root' })
export class PeriodService extends BaseApiService {
  private readonly resource = 'education/academic-periods/periods';

  create(dto: CreatePeriodDto): Observable<PeriodDto> {
    return this.post<PeriodDto, CreatePeriodDto>(this.resource, dto);
  }

  update(id: string, dto: UpdatePeriodDto): Observable<PeriodDto> {
    return this.patch<PeriodDto, UpdatePeriodDto>(`${this.resource}/${id}`, dto);
  }

  updateStatus(id: string, dto: UpdatePeriodStatusDto): Observable<PeriodDto> {
    return this.patch<PeriodDto, UpdatePeriodStatusDto>(`${this.resource}/${id}/status`, dto);
  }

  deleteById(id: string, query: DeletePeriodDto): Observable<PeriodDto> {
    return this.delete<PeriodDto>(`${this.resource}/${id}`, query);
  }

  findAll(params?: {
    page?: number;
    limit?: number;
    search?: string;
    sort?: 'asc' | 'desc';
  }): Observable<PaginatedResponse<PeriodDto>> {
    return this.get<PaginatedResponse<PeriodDto>>(this.resource, params);
  }

  findOne(id: string): Observable<ApiResponse<PeriodDto>> {
    return this.get<ApiResponse<PeriodDto>>(`${this.resource}/${id}`);
  }
}
