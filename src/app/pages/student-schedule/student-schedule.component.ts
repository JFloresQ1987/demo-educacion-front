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
  readonly selectedModule = signal<string | null>(null);

  readonly selectedAvailable = signal<AvailableSchedule[]>([]);
  readonly selectedRegistered = signal<SelectedSchedule[]>([]);

  readonly loading = signal(false);

  readonly canRegister = computed(() => this.selectedAvailable().length > 0 && !this.loading());

  readonly canRemove = computed(() => this.selectedRegistered().length > 0 && !this.loading());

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

  // loadModules(): void {
  //   this.service.getModules().subscribe({
  //     next: (response) => {
  //       const modules = response.data;
  //       this.modules.set(modules);
  //     },
  //     error: () => this.showError('No se pudieron cargar las carreras.'),
  //   });
  // }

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

        this.modules.set(
          [...uniqueModules.values()]
            .sort((a, b) => a.number - b.number)
            .map((module) => ({
              id: module.id,
              name: module.name,
            })),
        );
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

  getDayName(day: number): string {
    const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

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
}
