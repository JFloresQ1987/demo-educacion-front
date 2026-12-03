import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { CampusDto } from '../dtos/responses/campus.dto';
import { PaginatedResponse } from '../dtos/pagination.model';
import { ApiResponse } from '../dtos/api-response.model';
import { CreateCampusDto } from '../dtos/requests/create-campus.dto';
import { DeleteCampusDto } from '../dtos/requests/delete-campus.dto';
import { UpdateCampusDto } from '../dtos/requests/update-campus.dto';
import { UpdateCampusStatusDto } from '../dtos/requests/update-campus-status.dto';
import { UpdateCampusMainDto } from '../dtos/requests/update-campus-main.dto';

@Injectable({ providedIn: 'root' })
export class CampusService extends BaseApiService {
  private readonly resource = 'education/academic-structures/campuses';

  create(dto: CreateCampusDto): Observable<CampusDto> {
    return this.post<CampusDto, CreateCampusDto>(this.resource, dto);
  }

  update(id: string, dto: UpdateCampusDto): Observable<CampusDto> {
    return this.patch<CampusDto, UpdateCampusDto>(`${this.resource}/${id}`, dto);
  }

  updateStatus(id: string, dto: UpdateCampusStatusDto): Observable<CampusDto> {
    return this.patch<CampusDto, UpdateCampusStatusDto>(`${this.resource}/${id}/status`, dto);
  }

  updateMain(id: string, dto: UpdateCampusMainDto): Observable<CampusDto> {
    return this.patch<CampusDto, UpdateCampusMainDto>(`${this.resource}/${id}/main`, dto);
  }

  deleteById(id: string, query: DeleteCampusDto): Observable<CampusDto> {
    return this.delete<CampusDto>(`${this.resource}/${id}`, query);
  }

  findAll(params?: {
    page?: number;
    limit?: number;
    search?: string;
    sort?: 'asc' | 'desc';
  }): Observable<PaginatedResponse<CampusDto>> {
    return this.get<PaginatedResponse<CampusDto>>(this.resource, params);
  }

  findOne(id: string): Observable<ApiResponse<CampusDto>> {
    return this.get<ApiResponse<CampusDto>>(`${this.resource}/${id}`);
  }
}
