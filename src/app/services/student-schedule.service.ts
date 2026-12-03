import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  Career,
  AcademicGrade,
  AvailableSchedule,
  SelectedSchedule,
  RegisterScheduleRequest,
  ApiResult,
  AcademicModule,
  Campus,
  Classroom,
} from '../models/student-schedule.model';

import { environment } from '../../environments/environment';
import { ApiResponse } from '../models/payment-voucher.model';

@Injectable({
  providedIn: 'root',
})
export class StudentScheduleService {
  private readonly http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/student-schedules`;
  private readonly apiCampusesUrl = `${environment.apiUrl}/campuses`;

  getCareers(): Observable<ApiResponse<Career[]>> {
    return this.http.get<ApiResponse<Career[]>>(`${this.apiUrl}/careers`);
  }

  getModules(careerId: string) {
    return this.http.get<ApiResponse<AcademicModule[]>>(
      `${this.apiUrl}/careers/${careerId}/modules`,
    );
  }

  getCampuses(): Observable<ApiResponse<Campus[]>> {
    return this.http.get<ApiResponse<Campus[]>>(`${this.apiCampusesUrl}`);
  }

  getClassroomsByCampus(campusId: string): Observable<ApiResponse<Classroom[]>> {
    return this.http.get<ApiResponse<Classroom[]>>(`${this.apiCampusesUrl}/${campusId}/classrooms`);
  }

  getAcademicSummary(
    studentId: string,
    careerId: string,
  ): Observable<ApiResponse<AcademicGrade[]>> {
    return this.http.get<ApiResponse<AcademicGrade[]>>(
      `${this.apiUrl}/${studentId}/careers/${careerId}/grades`,
    );
  }

  getAvailableSchedules(
    studentId: string,
    careerId: string,
    moduleId: string,
  ): Observable<ApiResponse<AvailableSchedule[]>> {
    return this.http.get<ApiResponse<AvailableSchedule[]>>(
      `${this.apiUrl}/${studentId}/careers/${careerId}/modules/${moduleId}/available`,
    );
  }

  getSelectedSchedules(studentId: string): Observable<ApiResponse<SelectedSchedule[]>> {
    return this.http.get<ApiResponse<SelectedSchedule[]>>(`${this.apiUrl}/${studentId}/selected`);
  }

  registerSchedules(
    studentId: string,
    request: RegisterScheduleRequest,
  ): Observable<ApiResponse<ApiResult>> {
    return this.http.post<ApiResponse<ApiResult>>(`${this.apiUrl}/${studentId}/register`, request);
  }

  removeScheduleGroup(
    studentId: string,
    courseGroupId: string,
  ): Observable<ApiResponse<ApiResult>> {
    return this.http.delete<ApiResponse<ApiResult>>(
      `${this.apiUrl}/${studentId}/groups/${courseGroupId}`,
    );
  }
}
