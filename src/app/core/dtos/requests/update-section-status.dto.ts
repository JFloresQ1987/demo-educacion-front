export interface UpdateSectionStatusDto {
  status: 'ACTIVE' | 'INACTIVE';
  reason: string;
}
