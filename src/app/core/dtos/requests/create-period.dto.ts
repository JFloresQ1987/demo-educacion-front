export interface CreatePeriodDto {
  name: string;
  year: number;
  // startDate: Date;
  // endDate: Date;
  startDate: Date | null;
  endDate: Date | null;
  reason: string;
}
