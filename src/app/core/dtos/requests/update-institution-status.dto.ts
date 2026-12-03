export interface UpdateInstitutionStatusDto {
  status: 'ACTIVE' | 'INACTIVE';
  reason: string;
}
