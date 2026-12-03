import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { SectionDto } from '../dtos/responses/section.dto';
import { PaginatedResponse } from '../dtos/pagination.model';
import { ApiResponse } from '../dtos/api-response.model';
import { CreateSectionDto } from '../dtos/requests/create-section.dto';
import { DeleteSectionDto } from '../dtos/requests/delete-section.dto';
import { UpdateSectionDto } from '../dtos/requests/update-section.dto';
import { UpdateSectionStatusDto } from '../dtos/requests/update-section-status.dto';

@Injectable({ providedIn: 'root' })
export class SectionService extends BaseApiService {
  private readonly resource = 'education/academic-structures/sections';

  create(dto: CreateSectionDto): Observable<SectionDto> {
    return this.post<SectionDto, CreateSectionDto>(this.resource, dto);
  }

  update(id: string, dto: UpdateSectionDto): Observable<SectionDto> {
    return this.patch<SectionDto, UpdateSectionDto>(`${this.resource}/${id}`, dto);
  }

  updateStatus(id: string, dto: UpdateSectionStatusDto): Observable<SectionDto> {
    return this.patch<SectionDto, UpdateSectionStatusDto>(`${this.resource}/${id}/status`, dto);
  }

  deleteById(id: string, query: DeleteSectionDto): Observable<SectionDto> {
    return this.delete<SectionDto>(`${this.resource}/${id}`, query);
  }

  findAll(params?: {
    page?: number;
    limit?: number;
    search?: string;
    sort?: 'asc' | 'desc';
  }): Observable<PaginatedResponse<SectionDto>> {
    return this.get<PaginatedResponse<SectionDto>>(this.resource, params);
  }

  findOne(id: string): Observable<ApiResponse<SectionDto>> {
    return this.get<ApiResponse<SectionDto>>(`${this.resource}/${id}`);
  }
}
