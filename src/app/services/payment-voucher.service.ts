import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  ApiResponse,
  StudentResponse,
  PaymentVoucherConfig,
  CreatePaymentVoucherRequest,
  PaymentVoucherResponse,
} from '../models/payment-voucher.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PaymentVoucherService {
  private readonly http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/payment-vouchers`;

  private readonly studentUrl = `${environment.apiUrl}/students`;

  findStudentByDni(dni: string): Observable<ApiResponse<StudentResponse>> {
    return this.http.get<ApiResponse<StudentResponse>>(`${this.studentUrl}/dni/${dni}`);
  }

  getConfiguration(): Observable<ApiResponse<PaymentVoucherConfig>> {
    return this.http.get<ApiResponse<PaymentVoucherConfig>>(`${this.apiUrl}/config`);
  }

  create(request: CreatePaymentVoucherRequest): Observable<ApiResponse<PaymentVoucherResponse>> {
    return this.http.post<ApiResponse<PaymentVoucherResponse>>(this.apiUrl, request);
  }
}
