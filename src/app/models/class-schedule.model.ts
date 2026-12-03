export enum DayOfWeek {
  MONDAY = 'MONDAY',
  TUESDAY = 'TUESDAY',
  WEDNESDAY = 'WEDNESDAY',
  THURSDAY = 'THURSDAY',
  FRIDAY = 'FRIDAY',
  SATURDAY = 'SATURDAY',
  SUNDAY = 'SUNDAY',
}

export interface ScheduleBlock {
  dayOfWeek: DayOfWeek;
  startTime: string;
  endTime: string;
}

export interface CreateClassScheduleRequest {
  careerId: string;
  academicModuleId: string;
  courseGroupId: string;
  campusId: string;
  classroomId: string;
  teacherId: string;
  startDate: string;
  endDate: string;
  color: string | null;
  blocks: ScheduleBlock[];
}

export interface ScheduleOffering {
  id: string;
  careerId: string;
  academicModuleId: string;
  courseGroupId: string;
  campusId: string;
  classroomId: string;
  teacherId: string;
  startDate: string;
  endDate: string;
  color: string | null;
  blocks: ScheduleBlock[];
}

export interface ScheduleAvailability {
  success: boolean;
  data: ScheduleOffering[];
}

export interface ScheduleCell {
  day: DayOfWeek;
  startTime: string;
  endTime: string;
  available: boolean;
  selected: boolean;
  offering?: ScheduleOffering;
  label?: string;
  color?: string;
}

export interface ScheduleCatalogOption {
  id: string;
  name: string;
}
