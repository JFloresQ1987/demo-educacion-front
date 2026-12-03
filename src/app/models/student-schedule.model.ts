export interface Career {
  id: string;
  code: string;
  name: string;
}

export interface AcademicModule {
  id: string;
  name: string;
  number: number;
}

export interface Campus {
  id: string;
  code: string;
  name: string;
  address: string | null;
}

export interface Classroom {
  id: string;
  code: string;
  name: string;
  capacity: number | null;
  campusId: string;
}

export interface AcademicGrade {
  grade: number;
  course: {
    id: string;
    code: string;
    name: string;
    module: AcademicModule;
  };
}

export interface AvailableSchedule {
  id: string;
  courseId: string;
  courseCode: string;
  courseName: string;
  groupId: string;
  group: string;
  component: 'THEORY' | 'LABORATORY' | 'PRACTICE';
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  local: string;
  classroom: string;
  teacher: string;
  selected: boolean;
  enrolledGroupId: string | null;
}

export interface SelectedSchedule {
  // selectionId: string;
  // offeringId: string;
  // courseId: string;
  // courseCode: string;
  // courseName: string;
  // groupId: string;
  // group: string;
  // component: 'THEORY' | 'LABORATORY' | 'PRACTICE';
  // dayOfWeek: number;
  // startTime: string;
  // endTime: string;
  // local: string;
  // classroom: string;
  // teacher: string;

  // id: string;
  selectionId: string;
  offeringId: string;
  courseId: string;
  courseCode: string;
  courseName: string;
  groupId: string;
  group: string;
  component: 'THEORY' | 'LABORATORY' | 'PRACTICE';
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  local: string;
  classroom: string;
  teacher: string;
  selected: boolean;
  enrolledGroupId: string | null;
}

export interface RegisterScheduleRequest {
  offeringIds: string[];
}

export interface ApiResult {
  success: boolean;
  message: string;
  registered?: number;
}
