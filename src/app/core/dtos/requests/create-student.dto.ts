export interface CreateStudentDto {
  documentType: string;
  documentNumber: string;
  name: string;
  firstName: string;
  lastName: string;
  birthDate: Date;
  reason: string;
}
