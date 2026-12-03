export type PaymentMethod = 'CASH' | 'TRANSFER' | 'CARD' | 'DEPOSIT';

export interface StudentResponse {
  id: string;
  dni: string;
  fullName: string;
}

export interface PaymentVoucherConfig {
  companyName: string;
  companyRuc: string;
  series: string;
}

export interface PaymentVoucherDetailRequest {
  quantity: number;
  description: string;
  unitPrice: number;
}

export interface CreatePaymentVoucherRequest {
  studentDni: string;
  issueDate: string;
  paymentMethod: PaymentMethod;
  details: PaymentVoucherDetailRequest[];
}

export interface PaymentVoucherDetailResponse {
  id: string;
  quantity: number;
  description: string;
  unitPrice: string;
  amount: string;
}

export interface PaymentVoucherResponse {
  id: string;
  voucherNumber: string;
  companyRuc: string;
  companyName: string;
  studentDni: string;
  acquirerName: string;
  issueDate: string;
  paymentMethod: PaymentMethod;
  total: string;
  details: PaymentVoucherDetailResponse[];
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
