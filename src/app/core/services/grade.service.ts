import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { GradeDto } from '../dtos/responses/grade.dto';
import { PaginatedResponse } from '../dtos/pagination.model';
import { ApiResponse } from '../dtos/api-response.model';
import { CreateGradeDto } from '../dtos/requests/create-grade.dto';
import { DeleteGradeDto } from '../dtos/requests/delete-grade.dto';
import { UpdateGradeDto } from '../dtos/requests/update-grade.dto';
import { UpdateGradeStatusDto } from '../dtos/requests/update-grade-status.dto';
import { GradeSelectDto } from '../dtos/responses/grade-select.dto';

@Injectable({ providedIn: 'root' })
export class GradeService extends BaseApiService {
  private readonly resource = 'education/academic-structures/grades';

  create(dto: CreateGradeDto): Observable<GradeDto> {
    return this.post<GradeDto, CreateGradeDto>(this.resource, dto);
  }

  update(id: string, dto: UpdateGradeDto): Observable<GradeDto> {
    return this.patch<GradeDto, UpdateGradeDto>(`${this.resource}/${id}`, dto);
  }

  updateStatus(id: string, dto: UpdateGradeStatusDto): Observable<GradeDto> {
    return this.patch<GradeDto, UpdateGradeStatusDto>(`${this.resource}/${id}/status`, dto);
  }

  deleteById(id: string, query: DeleteGradeDto): Observable<GradeDto> {
    return this.delete<GradeDto>(`${this.resource}/${id}`, query);
  }

  findAll(params?: {
    page?: number;
    limit?: number;
    search?: string;
    sort?: 'asc' | 'desc';
  }): Observable<PaginatedResponse<GradeDto>> {
    return this.get<PaginatedResponse<GradeDto>>(this.resource, params);
  }

  findOne(id: string): Observable<ApiResponse<GradeDto>> {
    return this.get<ApiResponse<GradeDto>>(`${this.resource}/${id}`);
  }

  findAllForSelect(): Observable<ApiResponse<GradeSelectDto>> {
    return this.get<ApiResponse<GradeSelectDto>>(`${this.resource}/select`);
  }
}
