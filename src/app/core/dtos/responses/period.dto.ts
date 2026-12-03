// export interface Period {
//   id: string;
//   name: string;
//   year: number;
//   startDate: string;
//   endDate: string;
//   status: 'OPEN' | 'CLOSED';
// }

export interface PeriodDto {
  id: string;
  name: string;
  year: number;
  startDate: Date;
  endDate: Date;
  status: string;
}
