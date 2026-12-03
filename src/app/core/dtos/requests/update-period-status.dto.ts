export interface UpdatePeriodStatusDto {
  status: 'OPEN' | 'CLOSED';
  reason: string;
}
