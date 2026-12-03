import { Routes } from '@angular/router';
import { Institution } from './institution/institution';
import { InstitutionForm } from './institution/components/institution-form/institution-form';
import { Campus } from './campus/campus';
import { Level } from './level/level';
import { Grade } from './grade/grade';
import { Section } from './section/section';
import { CampusForm } from './campus/components/campus-form/campus-form';
import { GradeForm } from './grade/components/grade-form/grade-form';
import { LevelForm } from './level/components/level-form/level-form';
import { SectionForm } from './section/components/section-form/section-form';

export default [
  { path: 'institution', data: { breadcrumb: 'Institución' }, component: Institution },
  {
    path: 'institution/new',
    component: InstitutionForm,
  },
  {
    path: 'institution/edit/:id',
    component: InstitutionForm,
  },
  { path: 'campus', data: { breadcrumb: 'Sedes' }, component: Campus },
  {
    path: 'campus/new',
    component: CampusForm,
  },
  {
    path: 'campus/edit/:id',
    component: CampusForm,
  },
  { path: 'level', data: { breadcrumb: 'Institución' }, component: Level },
  {
    path: 'level/new',
    component: LevelForm,
  },
  {
    path: 'level/edit/:id',
    component: LevelForm,
  },
  { path: 'grade', data: { breadcrumb: 'Grados' }, component: Grade },
  {
    path: 'grade/new',
    component: GradeForm,
  },
  {
    path: 'grade/edit/:id',
    component: GradeForm,
  },
  { path: 'section', data: { breadcrumb: 'Secciones' }, component: Section },
  {
    path: 'section/new',
    component: SectionForm,
  },
  {
    path: 'section/edit/:id',
    component: SectionForm,
  },
  { path: '**', redirectTo: '/notfound' },
] as Routes;
