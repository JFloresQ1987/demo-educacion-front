export interface UpdateStudentStatusDto {
  status: 'ACTIVE' | 'WITHDRAWN' | 'GRADUATED';
  reason: string;
}
