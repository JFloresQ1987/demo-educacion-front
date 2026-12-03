import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  CreateClassScheduleRequest,
  ScheduleAvailability,
  ScheduleOffering,
} from '../models/class-schedule.model';

@Injectable({
  providedIn: 'root',
})
export class ClassScheduleService {
  private readonly http = inject(HttpClient);

  private readonly endpoint = '/api/v1/class-schedules';

  getAll(): Observable<ScheduleOffering[]> {
    return this.http.get<ScheduleOffering[]>(this.endpoint);
  }

  getAvailability(
    classroomId: string,
    teacherId: string,
    startDate: string,
    endDate: string,
  ): Observable<ScheduleAvailability> {
    const params = new HttpParams()
      .set('classroomId', classroomId)
      .set('teacherId', teacherId)
      .set('startDate', startDate)
      .set('endDate', endDate);

    return this.http.get<ScheduleAvailability>(`${this.endpoint}/availability`, { params });
  }

  create(request: CreateClassScheduleRequest): Observable<{
    success: boolean;
    message: string;
    data: ScheduleOffering;
  }> {
    return this.http.post<{
      success: boolean;
      message: string;
      data: ScheduleOffering;
    }>(this.endpoint, request);
  }

  remove(id: string): Observable<{
    success: boolean;
    message: string;
  }> {
    return this.http.delete<{
      success: boolean;
      message: string;
    }>(`${this.endpoint}/${id}`);
  }
}
