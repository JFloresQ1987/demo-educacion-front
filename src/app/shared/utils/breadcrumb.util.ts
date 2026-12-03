export const periodFormBreadcrumb = (isEdit: boolean) => [
  { label: 'Gestión de Períodos', routerLink: '/academic-period/period' },
  { label: isEdit ? 'Editar' : 'Nuevo' },
];

export const institutionFormBreadcrumb = (isEdit: boolean) => [
  { label: 'Gestión de la Institución', routerLink: '/academic-structure/institution' },
  { label: isEdit ? 'Editar' : 'Nuevo' },
];

export const campusFormBreadcrumb = (isEdit: boolean) => [
  { label: 'Gestión de Sedes', routerLink: '/academic-structure/campus' },
  { label: isEdit ? 'Editar' : 'Nuevo' },
];

export const levelFormBreadcrumb = (isEdit: boolean) => [
  { label: 'Gestión de Niveles', routerLink: '/academic-structure/level' },
  { label: isEdit ? 'Editar' : 'Nuevo' },
];

export const gradeFormBreadcrumb = (isEdit: boolean) => [
  { label: 'Gestión de Grados', routerLink: '/academic-structure/grade' },
  { label: isEdit ? 'Editar' : 'Nuevo' },
];

export const sectionFormBreadcrumb = (isEdit: boolean) => [
  { label: 'Gestión de Secciones', routerLink: '/academic-structure/section' },
  { label: isEdit ? 'Editar' : 'Nuevo' },
];

export const studentFormBreadcrumb = (isEdit: boolean) => [
  { label: 'Gestión de Estudiantes', routerLink: '/enrollment/student' },
  { label: isEdit ? 'Editar' : 'Nuevo' },
];

export const classOfferingFormBreadcrumb = (isEdit: boolean) => [
  { label: 'Gestión de Matrículas', routerLink: '/enrollment/class-offering' },
  { label: isEdit ? 'Editar' : 'Nuevo' },
];
