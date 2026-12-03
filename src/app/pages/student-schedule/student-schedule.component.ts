import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';

import { SelectModule } from 'primeng/select';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { MessageService, ConfirmationService } from 'primeng/api';

import { StudentScheduleService } from '../../services/student-schedule.service';
import {
  Career,
  AcademicGrade,
  AvailableSchedule,
  SelectedSchedule,
} from '../../models/student-schedule.model';
import { DayOfWeek } from '../../models/class-schedule.model';

@Component({
  selector: 'app-student-schedule',
  standalone: true,
  imports: [FormsModule, SelectModule, TableModule, ButtonModule, ToastModule, ConfirmDialogModule],
  providers: [MessageService, ConfirmationService],
  templateUrl: './student-schedule.component.html',
  styleUrl: './student-schedule.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentScheduleComponent implements OnInit {
  private readonly service = inject(StudentScheduleService);
  private readonly messages = inject(MessageService);
  private readonly confirmation = inject(ConfirmationService);

  // Sustituir por el identificador obtenido del usuario autenticado.
  readonly studentId = signal<string>('f43ed5b8-58de-4b4d-97ed-9b48f3e16a39'); // TODO: valor en duro

  readonly careers = signal<Career[]>([]);
  readonly grades = signal<AcademicGrade[]>([]);
  readonly modules = signal<{ id: string; name: string }[]>([]);

  readonly availableSchedules = signal<AvailableSchedule[]>([]);
  readonly selectedSchedules = signal<SelectedSchedule[]>([]);

  readonly selectedCareer = signal<Career | null>(null);
  // readonly selectedModule = signal<string | null>(null);
  readonly selectedModule = signal<string | null>(null);

  readonly selectedAvailable = signal<AvailableSchedule[]>([]);
  readonly selectedRegistered = signal<SelectedSchedule[]>([]);

  readonly loading = signal(false);

  readonly canRegister = computed(() => this.selectedAvailable().length > 0 && !this.loading());

  readonly canRemove = computed(() => this.selectedRegistered().length > 0 && !this.loading());

  readonly selectedModuleName = computed(() => {
    const selectedId = this.selectedModule();

    return this.modules().find((module) => module.id === selectedId)?.name ?? 'No seleccionado';
  });

  readonly days = [
    { label: 'LUNES', value: DayOfWeek.MONDAY },
    { label: 'MARTES', value: DayOfWeek.TUESDAY },
    { label: 'MIERCOLES', value: DayOfWeek.WEDNESDAY },
    { label: 'JUEVES', value: DayOfWeek.THURSDAY },
    { label: 'VIERNES', value: DayOfWeek.FRIDAY },
    { label: 'SABADO', value: DayOfWeek.SATURDAY },
    { label: 'DOMINGO', value: DayOfWeek.SUNDAY },
  ];

  ngOnInit(): void {
    this.loadCareers();
  }

  loadCareers(): void {
    this.service.getCareers().subscribe({
      next: (response) => {
        const careers = response.data;
        this.careers.set(careers);
      },
      error: () => this.showError('No se pudieron cargar las carreras.'),
    });
  }

  private loadModules(careerId: string): void {
    this.service.getModules(careerId).subscribe({
      next: (response) => {
        const modules = response.data;
        this.modules.set(modules);
      },
      error: () => this.showError('No se pudieron cargar los módulos.'),
    });
  }

  onCareerChange(career: Career | null): void {
    this.selectedCareer.set(career);
    this.selectedModule.set(null);

    this.grades.set([]);
    this.modules.set([]);
    this.availableSchedules.set([]);
    this.selectedAvailable.set([]);

    if (!career) return;

    const studentId = this.studentId();

    this.service.getAcademicSummary(studentId, career.id).subscribe({
      next: (response) => {
        const grades = response.data;
        this.grades.set(grades);

        const uniqueModules = new Map(
          grades.map((item) => [item.course.module.id, item.course.module]),
        );

        // this.modules.set(
        //   [...uniqueModules.values()]
        //     .sort((a, b) => a.number - b.number)
        //     .map((module) => ({
        //       id: module.id,
        //       name: module.name,
        //     })),
        // );

        this.loadModules(career.id);
      },
      error: () => this.showError('No se pudo cargar el resumen académico.'),
    });
  }

  onModuleChange(moduleId: string | null): void {
    this.selectedModule.set(moduleId);
    this.availableSchedules.set([]);
    this.selectedAvailable.set([]);

    const career = this.selectedCareer();

    if (!career || !moduleId) return;

    this.loading.set(true);

    this.service
      .getAvailableSchedules(this.studentId(), career.id, moduleId)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          const schedules = response.data;
          this.availableSchedules.set(schedules);
        },
        error: () => this.showError('No se pudieron cargar los horarios.'),
      });

    this.reloadSchedules();
  }

  onAvailableSelectionChange(rows: AvailableSchedule[]): void {
    const conflicts = rows.some((row) => {
      const enrolledGroup = row.enrolledGroupId;

      return enrolledGroup !== null && enrolledGroup !== row.groupId;
    });

    if (conflicts) {
      this.showError('El mismo curso no puedes llevarlo en diferentes grupos.');
      this.selectedAvailable.set([]);
      return;
    }

    this.selectedAvailable.set(rows);
  }

  registerSchedules(): void {
    const selected = this.selectedAvailable();

    if (!selected.length) return;

    this.loading.set(true);

    this.service
      .registerSchedules(this.studentId(), { offeringIds: selected.map((item) => item.id) })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          this.messages.add({
            severity: 'success',
            summary: 'Operación exitosa',
            detail: response.message,
          });

          this.selectedAvailable.set([]);
          this.reloadSchedules();
        },
        error: (error) => {
          this.showError(error.error?.message ?? 'No se pudo registrar el horario.');
        },
      });
  }

  onRegisteredSelectionChange(rows: SelectedSchedule[]): void {
    const selectedGroupIds = new Set(rows.map((row) => row.groupId));

    // Al seleccionar una fila, resaltar todas las filas del grupo.
    const expanded = this.selectedSchedules().filter((row) => selectedGroupIds.has(row.groupId));

    this.selectedRegistered.set(expanded);
  }

  removeSchedules(): void {
    const groups = [...new Set(this.selectedRegistered().map((row) => row.groupId))];

    if (!groups.length) return;

    this.confirmation.confirm({
      header: 'Confirmar operación',
      message: '¿Deseas quitar los grupos seleccionados de tu horario?',
      icon: 'pi pi-exclamation-triangle',
      accept: () => this.removeSelectedGroups(groups),
    });
  }

  private removeSelectedGroups(groups: string[]): void {
    this.loading.set(true);

    const removeNext = (index: number): void => {
      if (index >= groups.length) {
        this.loading.set(false);
        this.selectedRegistered.set([]);
        this.reloadSchedules();

        this.messages.add({
          severity: 'success',
          summary: 'Operación exitosa',
          detail: 'Se quitaron los grupos seleccionados.',
        });
        return;
      }

      this.service.removeScheduleGroup(this.studentId(), groups[index]).subscribe({
        next: () => removeNext(index + 1),
        error: (error) => {
          this.loading.set(false);
          this.showError(error.error?.message ?? 'No se pudo quitar el horario.');
        },
      });
    };

    removeNext(0);
  }

  private reloadSchedules(): void {
    const career = this.selectedCareer();
    const moduleId = this.selectedModule();

    this.service.getSelectedSchedules(this.studentId()).subscribe({
      next: (response) => {
        const data = response.data;
        this.selectedSchedules.set(data);
      },
      error: () => this.showError('No se pudo actualizar tu horario.'),
    });

    if (career && moduleId) {
      this.service.getAvailableSchedules(this.studentId(), career.id, moduleId).subscribe({
        next: (response) => {
          const data = response.data;
          this.availableSchedules.set(data);
        },
      });
    }
  }

  getDayName(day: string): string {
    const days: Record<string, string> = {
      MONDAY: 'Lunes',
      TUESDAY: 'Martes',
      WEDNESDAY: 'Miércoles',
      THURSDAY: 'Jueves',
      FRIDAY: 'Viernes',
      SATURDAY: 'Sábado',
      SUNDAY: 'Domingo',
    };

    return days[day] ?? 'No definido';
  }

  getComponentName(component: string): string {
    const names: Record<string, string> = {
      THEORY: 'Teoría',
      LABORATORY: 'Laboratorio',
      PRACTICE: 'Práctica',
    };

    return names[component] ?? component;
  }

  private showError(detail: string): void {
    this.messages.add({
      severity: 'error',
      summary: 'Validación',
      detail,
    });
  }

  trackByCourseId(index: number, item: AcademicGrade): string {
    return item.course.id;
  }

  printGrades(): void {
    if (!this.grades().length) {
      return;
    }

    const printContent = document.getElementById('grades-print-area');

    if (!printContent) {
      return;
    }

    const printWindow = window.open('', '_blank', 'width=1000,height=700');

    if (!printWindow) {
      return;
    }

    printWindow.document.write(`
    <!DOCTYPE html>
    <html lang="es">
      <head>
        <meta charset="UTF-8">
        <title>Resumen de notas académicas</title>
        <style>
          @page {
            size: A4 landscape;
            margin: 15mm;
          }

          body {
            font-family: Arial, sans-serif;
            color: #334155;
            padding: 20px;
          }

          h2 {
            text-align: center;
            color: #1e3a5f;
            margin-bottom: 25px;
          }

          table {
            width: 100%;
            border-collapse: collapse;
          }

          th {
            background: #1e3a5f !important;
            color: white !important;
            padding: 12px;
            text-align: left;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          td {
            padding: 10px;
            border: 1px solid #dbe2ea;
          }

          tbody tr:nth-child(even) {
            background: #f1f5f9 !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          .text-center {
            text-align: center;
          }
        </style>
      </head>
      <body>
        <h2>RESUMEN DE MIS NOTAS ACADÉMICAS</h2>
        ${printContent.innerHTML}
      </body>
    </html>
  `);

    printWindow.document.close();

    printWindow.onload = () => {
      printWindow.focus();
      printWindow.print();
      printWindow.close();
    };
  }
}
