export interface UpdateLevelStatusDto {
  status: 'ACTIVE' | 'INACTIVE';
  reason: string;
}
