import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { LevelDto } from '../dtos/responses/level.dto';
import { PaginatedResponse } from '../dtos/pagination.model';
import { ApiResponse } from '../dtos/api-response.model';
import { CreateLevelDto } from '../dtos/requests/create-level.dto';
import { DeleteLevelDto } from '../dtos/requests/delete-level.dto';
import { UpdateLevelDto } from '../dtos/requests/update-level.dto';
import { UpdateLevelStatusDto } from '../dtos/requests/update-level-status.dto';
import { LevelSelectDto } from '../dtos/responses/level-select.dto';

@Injectable({ providedIn: 'root' })
export class LevelService extends BaseApiService {
  private readonly resource = 'education/academic-structures/levels';

  create(dto: CreateLevelDto): Observable<LevelDto> {
    return this.post<LevelDto, CreateLevelDto>(this.resource, dto);
  }

  update(id: string, dto: UpdateLevelDto): Observable<LevelDto> {
    return this.patch<LevelDto, UpdateLevelDto>(`${this.resource}/${id}`, dto);
  }

  updateStatus(id: string, dto: UpdateLevelStatusDto): Observable<LevelDto> {
    return this.patch<LevelDto, UpdateLevelStatusDto>(`${this.resource}/${id}/status`, dto);
  }

  deleteById(id: string, query: DeleteLevelDto): Observable<LevelDto> {
    return this.delete<LevelDto>(`${this.resource}/${id}`, query);
  }

  findAll(params?: {
    page?: number;
    limit?: number;
    search?: string;
    sort?: 'asc' | 'desc';
  }): Observable<PaginatedResponse<LevelDto>> {
    return this.get<PaginatedResponse<LevelDto>>(this.resource, params);
  }

  findOne(id: string): Observable<ApiResponse<LevelDto>> {
    return this.get<ApiResponse<LevelDto>>(`${this.resource}/${id}`);
  }

  findAllForSelect(): Observable<ApiResponse<LevelSelectDto>> {
    return this.get<ApiResponse<LevelSelectDto>>(`${this.resource}/select`);
  }
}
