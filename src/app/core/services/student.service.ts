import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { StudentDto } from '../dtos/responses/student.dto';
import { PaginatedResponse } from '../dtos/pagination.model';
import { ApiResponse } from '../dtos/api-response.model';
import { CreateStudentDto } from '../dtos/requests/create-student.dto';
import { DeleteStudentDto } from '../dtos/requests/delete-student.dto';
import { UpdateStudentStatusDto } from '../dtos/requests/update-student-status.dto';
import { UpdateStudentDto } from '../dtos/requests/update-student.dto';

@Injectable({ providedIn: 'root' })
export class StudentService extends BaseApiService {
  private readonly resource = 'education/enrollments/students';

  create(dto: CreateStudentDto): Observable<StudentDto> {
    return this.post<StudentDto, CreateStudentDto>(this.resource, dto);
  }

  update(id: string, dto: UpdateStudentDto): Observable<StudentDto> {
    return this.patch<StudentDto, UpdateStudentDto>(`${this.resource}/${id}`, dto);
  }

  updateStatus(id: string, dto: UpdateStudentStatusDto): Observable<StudentDto> {
    return this.patch<StudentDto, UpdateStudentStatusDto>(`${this.resource}/${id}/status`, dto);
  }

  deleteById(id: string, query: DeleteStudentDto): Observable<StudentDto> {
    return this.delete<StudentDto>(`${this.resource}/${id}`, query);
  }

  findAll(params?: {
    page?: number;
    limit?: number;
    search?: string;
    sort?: 'asc' | 'desc';
  }): Observable<PaginatedResponse<StudentDto>> {
    return this.get<PaginatedResponse<StudentDto>>(this.resource, params);
  }

  findOne(id: string): Observable<ApiResponse<StudentDto>> {
    return this.get<ApiResponse<StudentDto>>(`${this.resource}/${id}`);
  }
}
