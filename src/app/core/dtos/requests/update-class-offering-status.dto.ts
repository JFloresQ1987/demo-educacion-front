export interface UpdateClassOfferingStatusDto {
  status: 'OPEN' | 'CLOSED';
  reason: string;
}
