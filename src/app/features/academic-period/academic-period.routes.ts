import { Routes } from '@angular/router';
import { PeriodForm } from './period/components/period-form/period-form';
import { Period } from './period/period';

export default [
  { path: 'period', data: { breadcrumb: 'Period' }, component: Period },
  {
    path: 'period/new',
    component: PeriodForm,
  },
  {
    path: 'period/edit/:id',
    component: PeriodForm,
  },
  { path: '**', redirectTo: '/notfound' },
] as Routes;
