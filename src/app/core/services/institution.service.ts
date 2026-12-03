import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { InstitutionDto } from '../dtos/responses/institution.dto';
import { PaginatedResponse } from '../dtos/pagination.model';
import { ApiResponse } from '../dtos/api-response.model';
import { CreateInstitutionDto } from '../dtos/requests/create-institution.dto';
import { DeleteInstitutionDto } from '../dtos/requests/delete-institution.dto';
import { UpdateInstitutionDto } from '../dtos/requests/update-institution.dto';
import { UpdateInstitutionStatusDto } from '../dtos/requests/update-institution-status.dto';
import { InstitutionSelectDto } from '../dtos/responses/institution-select.dto';

@Injectable({ providedIn: 'root' })
export class InstitutionService extends BaseApiService {
  private readonly resource = 'education/academic-structures/institutions';

  create(dto: CreateInstitutionDto): Observable<InstitutionDto> {
    return this.post<InstitutionDto, CreateInstitutionDto>(this.resource, dto);
  }

  update(id: string, dto: UpdateInstitutionDto): Observable<InstitutionDto> {
    return this.patch<InstitutionDto, UpdateInstitutionDto>(`${this.resource}/${id}`, dto);
  }

  updateStatus(id: string, dto: UpdateInstitutionStatusDto): Observable<InstitutionDto> {
    return this.patch<InstitutionDto, UpdateInstitutionStatusDto>(
      `${this.resource}/${id}/status`,
      dto,
    );
  }

  deleteById(id: string, query: DeleteInstitutionDto): Observable<InstitutionDto> {
    return this.delete<InstitutionDto>(`${this.resource}/${id}`, query);
  }

  findAll(params?: {
    page?: number;
    limit?: number;
    search?: string;
    sort?: 'asc' | 'desc';
  }): Observable<PaginatedResponse<InstitutionDto>> {
    return this.get<PaginatedResponse<InstitutionDto>>(this.resource, params);
  }

  findOne(id: string): Observable<ApiResponse<InstitutionDto>> {
    return this.get<ApiResponse<InstitutionDto>>(`${this.resource}/${id}`);
  }

  findAllForSelect(): Observable<ApiResponse<InstitutionSelectDto>> {
    return this.get<ApiResponse<InstitutionSelectDto>>(`${this.resource}/select`);
  }
}
