export interface UpdateCampusStatusDto {
  status: 'ACTIVE' | 'INACTIVE';
  reason: string;
}
