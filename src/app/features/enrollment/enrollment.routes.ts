import { Routes } from '@angular/router';
import { StudentForm } from './student/components/student-form/student-form';
import { Student } from './student/student';
import { ClassOffering } from './class-offering/class-offering';
import { ClassOfferingForm } from './class-offering/components/class-offering-form/class-offering-form';

export default [
  { path: 'student', data: { breadcrumb: 'Estudiante' }, component: Student },
  {
    path: 'student/new',
    component: StudentForm,
  },
  {
    path: 'student/edit/:id',
    component: StudentForm,
  },
  { path: 'class-offering', data: { breadcrumb: 'Clase' }, component: ClassOffering },
  {
    path: 'class-offering/new',
    component: ClassOfferingForm,
  },
  {
    path: 'class-offering/edit/:id',
    component: ClassOfferingForm,
  },
  { path: '**', redirectTo: '/notfound' },
] as Routes;
