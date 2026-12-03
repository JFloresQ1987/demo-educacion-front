export interface UpdateGradeStatusDto {
  status: 'ACTIVE' | 'INACTIVE';
  reason: string;
}
