import { Routes } from '@angular/router';
import { Documentation } from './documentation/documentation';
import { Crud } from './crud/crud';
import { Empty } from './empty/empty';
import { PaymentVoucherComponent } from './payment-voucher/payment-voucher.component';
import { StudentScheduleComponent } from './student-schedule/student-schedule.component';
import { ClassScheduleComponent } from './class-schedule/class-schedule.component';

export default [
  { path: 'documentation', component: Documentation },
  { path: 'crud', component: Crud },
  { path: 'empty', component: Empty },
  { path: 'comprobante-pago', component: PaymentVoucherComponent },
  { path: 'gestion-horario', component: ClassScheduleComponent },
  { path: 'horario-estudiante', component: StudentScheduleComponent },
  { path: '**', redirectTo: '/notfound' },
] as Routes;
