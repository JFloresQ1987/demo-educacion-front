import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { ClassOfferingDto } from '../dtos/responses/class-offering.dto';
import { PaginatedResponse } from '../dtos/pagination.model';
import { ApiResponse } from '../dtos/api-response.model';
import { CreateClassOfferingDto } from '../dtos/requests/create-class-offering.dto';
import { DeleteClassOfferingDto } from '../dtos/requests/delete-class-offering.dto';
import { UpdateClassOfferingStatusDto } from '../dtos/requests/update-class-offering-status.dto';
import { UpdateClassOfferingDto } from '../dtos/requests/update-class-offering.dto';

@Injectable({ providedIn: 'root' })
export class ClassOfferingService extends BaseApiService {
  private readonly resource = 'education/enrollments/class-offerings';

  create(dto: CreateClassOfferingDto): Observable<ClassOfferingDto> {
    return this.post<ClassOfferingDto, CreateClassOfferingDto>(this.resource, dto);
  }

  update(id: string, dto: UpdateClassOfferingDto): Observable<ClassOfferingDto> {
    return this.patch<ClassOfferingDto, UpdateClassOfferingDto>(`${this.resource}/${id}`, dto);
  }

  updateStatus(id: string, dto: UpdateClassOfferingStatusDto): Observable<ClassOfferingDto> {
    return this.patch<ClassOfferingDto, UpdateClassOfferingStatusDto>(
      `${this.resource}/${id}/status`,
      dto,
    );
  }

  deleteById(id: string, query: DeleteClassOfferingDto): Observable<ClassOfferingDto> {
    return this.delete<ClassOfferingDto>(`${this.resource}/${id}`, query);
  }

  findAll(params?: {
    page?: number;
    limit?: number;
    search?: string;
    sort?: 'asc' | 'desc';
  }): Observable<PaginatedResponse<ClassOfferingDto>> {
    return this.get<PaginatedResponse<ClassOfferingDto>>(this.resource, params);
  }

  findOne(id: string): Observable<ApiResponse<ClassOfferingDto>> {
    return this.get<ApiResponse<ClassOfferingDto>>(`${this.resource}/${id}`);
  }
}
