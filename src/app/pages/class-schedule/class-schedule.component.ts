import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';

import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { ColorPickerModule } from 'primeng/colorpicker';
import { InputNumberModule } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { TextareaModule } from 'primeng/textarea';
import { MessageModule } from 'primeng/message';
import { TooltipModule } from 'primeng/tooltip';

import { DayOfWeek, ScheduleBlock, ScheduleOffering } from '../../models/class-schedule.model';
import { ClassScheduleService } from '../../services/class-schedule.service';
import { StudentScheduleService } from '../../services/student-schedule.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Campus, Career } from '../../models/student-schedule.model';

interface Option {
  id: string;
  name: string;
}

interface TimeSlot {
  startTime: string;
  endTime: string;
}

interface ScheduleCell {
  day: DayOfWeek;
  startTime: string;
  endTime: string;
  selected: boolean;
  occupied: boolean;
  offering?: ScheduleOffering;
}

@Component({
  selector: 'app-class-schedule',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    ReactiveFormsModule,
    SelectModule,
    DatePickerModule,
    ColorPickerModule,
    InputNumberModule,
    ButtonModule,
    TableModule,
    TextareaModule,
    MessageModule,
    TooltipModule,
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './class-schedule.component.html',
  styleUrl: './class-schedule.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassScheduleComponent {
  private readonly messages = inject(MessageService);
  private readonly fb = inject(FormBuilder);
  private readonly studentScheduleService = inject(StudentScheduleService);
  private readonly scheduleService = inject(ClassScheduleService);

  readonly days = [
    { label: 'LUNES', value: DayOfWeek.MONDAY },
    { label: 'MARTES', value: DayOfWeek.TUESDAY },
    { label: 'MIERCOLES', value: DayOfWeek.WEDNESDAY },
    { label: 'JUEVES', value: DayOfWeek.THURSDAY },
    { label: 'VIERNES', value: DayOfWeek.FRIDAY },
    { label: 'SABADO', value: DayOfWeek.SATURDAY },
    { label: 'DOMINGO', value: DayOfWeek.SUNDAY },
  ];

  readonly careers = signal<Option[]>([]);
  readonly modules = signal<Option[]>([]);
  readonly groups = signal<Option[]>([]);
  readonly campuses = signal<Option[]>([]);
  readonly classrooms = signal<Option[]>([]);
  readonly teachers = signal<Option[]>([]);

  readonly offerings = signal<ScheduleOffering[]>([]);
  readonly selectedBlocks = signal<ScheduleBlock[]>([]);
  readonly loading = signal(false);

  readonly careerSyllabus = signal('');
  readonly classroomCapacity = signal(0);
  readonly eligibleStudents = signal(0);

  readonly selectedCareer = signal<Career | null>(null);
  readonly selectedModule = signal<string | null>(null);
  readonly selectedCampuses = signal<Career | null>(null);
  readonly selectedClassroom = signal<string | null>(null);

  readonly color = signal<string | null>(null);

  readonly form = this.fb.group({
    careerId: ['', Validators.required],
    academicModuleId: ['', Validators.required],
    courseGroupId: ['', Validators.required],
    startDate: [null as Date | null, Validators.required],
    endDate: [null as Date | null, Validators.required],
    campusId: ['', Validators.required],
    classroomId: ['', Validators.required],
    teacherId: ['', Validators.required],
  });

  readonly slots = this.createTimeSlots();

  readonly cells = computed<ScheduleCell[]>(() => {
    const selected = this.selectedBlocks();
    const offerings = this.offerings();

    return this.slots.flatMap((slot) =>
      this.days.map((day) => {
        const offering = offerings.find((item) =>
          item.blocks.some(
            (block) =>
              block.dayOfWeek === day.value &&
              this.overlaps(slot.startTime, slot.endTime, block.startTime, block.endTime),
          ),
        );

        const isSelected = selected.some(
          (block) => block.dayOfWeek === day.value && block.startTime === slot.startTime,
        );

        return {
          ...slot,
          day: day.value,
          selected: isSelected,
          occupied: !!offering,
          offering,
        };
      }),
    );
  });

  readonly totalWeeklyHours = computed(() => this.selectedBlocks().length * 0.5);

  readonly summary = computed(() => {
    const selected = this.selectedBlocks();

    return this.days.flatMap((day) => {
      const blocks = selected.filter((block) => block.dayOfWeek === day.value);

      if (blocks.length === 0) {
        return [];
      }

      return [
        {
          day: day.label,
          blocks: this.mergeBlocks(blocks),
        },
      ];
    });
  });

  constructor() {
    this.loadCatalogs();
    this.loadRegisteredSchedules();

    this.form.controls.careerId.valueChanges.subscribe((id) => {
      this.selectedBlocks.set([]);

      if (id) {
        this.loadCareerDetails(id);
        this.loadModules(id);
      } else {
        this.careerSyllabus.set('');
        this.modules.set([]);
      }
    });

    this.form.controls.classroomId.valueChanges.subscribe((id) => {
      this.selectedBlocks.set([]);

      if (id) {
        this.loadClassroomDetails(id);
        this.loadAvailability();
      } else {
        this.classroomCapacity.set(0);
      }
    });

    this.form.controls.academicModuleId.valueChanges.subscribe((id) => {
      this.selectedBlocks.set([]);

      if (id) {
        this.loadGroups(id);
        this.loadEligibleStudents();
      } else {
        this.groups.set([]);
      }
    });

    this.form.controls.teacherId.valueChanges.subscribe(() => {
      this.selectedBlocks.set([]);
      this.loadAvailability();
    });

    this.form.controls.startDate.valueChanges.subscribe(() => {
      this.selectedBlocks.set([]);
      this.loadAvailability();
    });

    this.form.controls.endDate.valueChanges.subscribe(() => {
      this.selectedBlocks.set([]);
      this.loadAvailability();
    });

    this.form.controls.campusId.valueChanges.subscribe(() => {
      this.form.controls.classroomId.reset('');
      this.classrooms.set([]);
      this.selectedBlocks.set([]);
      this.loadAvailability();
    });
  }

  private createTimeSlots(): TimeSlot[] {
    const slots: TimeSlot[] = [];

    // Horario de 07:00 a 21:00.
    for (let minutes = 420; minutes < 1260; minutes += 60) {
      slots.push({
        startTime: this.formatTime(minutes),
        endTime: this.formatTime(minutes + 60),
      });
    }

    return slots;
  }

  private formatTime(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const remainder = minutes % 60;

    return `${String(hours).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`;
  }

  private toMinutes(time: string): number {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  }

  private overlaps(startA: string, endA: string, startB: string, endB: string): boolean {
    return (
      this.toMinutes(startA) < this.toMinutes(endB) && this.toMinutes(endA) > this.toMinutes(startB)
    );
  }

  private mergeBlocks(blocks: ScheduleBlock[]) {
    const sorted = [...blocks].sort(
      (a, b) => this.toMinutes(a.startTime) - this.toMinutes(b.startTime),
    );

    const ranges: { start: string; end: string }[] = [];

    for (const block of sorted) {
      const previous = ranges.at(-1);

      if (previous && previous.end === block.startTime) {
        previous.end = block.endTime;
      } else {
        ranges.push({
          start: block.startTime,
          end: block.endTime,
        });
      }
    }

    return ranges;
  }

  isCellOccupied(cell: ScheduleCell): boolean {
    return cell.occupied;
  }

  toggleCell(cell: ScheduleCell): void {
    if (cell.occupied) {
      return;
    }

    const exists = this.selectedBlocks().some(
      (block) => block.dayOfWeek === cell.day && block.startTime === cell.startTime,
    );

    if (exists) {
      this.selectedBlocks.update((blocks) =>
        blocks.filter(
          (block) => !(block.dayOfWeek === cell.day && block.startTime === cell.startTime),
        ),
      );

      return;
    }

    this.selectedBlocks.update((blocks) => [
      ...blocks,
      {
        dayOfWeek: cell.day,
        startTime: cell.startTime,
        endTime: cell.endTime,
      },
    ]);
  }

  save(): void {
    if (this.form.invalid || this.selectedBlocks().length === 0) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();

    if (!value.startDate || !value.endDate) {
      return;
    }

    if (value.startDate > value.endDate) {
      return;
    }

    if (this.eligibleStudents() > this.classroomCapacity()) {
      return;
    }

    this.loading.set(true);

    this.scheduleService
      .create({
        careerId: value.careerId!,
        academicModuleId: value.academicModuleId!,
        courseGroupId: value.courseGroupId!,
        campusId: value.campusId!,
        classroomId: value.classroomId!,
        teacherId: value.teacherId!,
        startDate: this.toDateString(value.startDate),
        endDate: this.toDateString(value.endDate),
        color: this.color(),
        blocks: this.selectedBlocks(),
      })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: () => {
          this.selectedBlocks.set([]);
          this.loadAvailability();
        },
      });
  }

  private toDateString(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  private loadAvailability(): void {
    const { classroomId, teacherId, startDate, endDate } = this.form.getRawValue();

    if (!classroomId || !teacherId || !startDate || !endDate) {
      this.offerings.set([]);
      return;
    }

    this.scheduleService
      .getAvailability(
        classroomId,
        teacherId,
        this.toDateString(startDate),
        this.toDateString(endDate),
      )
      .subscribe({
        next: (response) => {
          this.offerings.set(response.data);
        },
      });
  }

  private loadCatalogs(): void {
    // Conectar con los servicios de catálogos existentes:
    // careers, campuses y teachers.
    this.studentScheduleService.getCareers().subscribe({
      next: (response) => {
        const careers = response.data;
        this.careers.set(careers);
      },
      error: () => this.showError('No se pudieron cargar las carreras.'),
    });

    this.studentScheduleService.getCampuses().subscribe({
      next: (response) => {
        const campuses = response.data;
        this.campuses.set(campuses);
      },
      error: () => this.showError('No se pudieron cargar las carreras.'),
    });
  }

  private loadCareerDetails(id: string): void {
    // Consultar carrera y cargar su resumen de temario.
  }

  private loadModules(careerId: string): void {
    this.studentScheduleService.getModules(careerId).subscribe({
      next: (response) => {
        const modules = response.data;
        this.modules.set(modules);
      },
      error: () => this.showError('No se pudieron cargar los módulos.'),
    });
  }

  private loadClassroom(campusesId: string): void {
    this.studentScheduleService.getClassroomsByCampus(campusesId).subscribe({
      next: (response) => {
        const classrooms = response.data;
        this.classrooms.set(classrooms);
      },
      error: () => this.showError('No se pudieron cargar las aulas.'),
    });
  }

  private loadGroups(moduleId: string): void {
    // Consultar grupos del módulo.
  }

  private loadClassroomDetails(classroomId: string): void {
    // Consultar capacidad y local del aula.
  }

  private loadEligibleStudents(): void {
    // Consultar estudiantes aptos para la carrera y módulo.
  }

  getCell(day: DayOfWeek, startTime: string): ScheduleCell | undefined {
    return this.cells().find((cell) => cell.day === day && cell.startTime === startTime);
  }

  removeSchedule(id: string): void {
    this.scheduleService.remove(id).subscribe({
      next: () => this.loadRegisteredSchedules(),
    });
  }

  private loadRegisteredSchedules(): void {
    this.scheduleService.getAll().subscribe({
      next: (data) => this.offerings.set(data),
    });
  }

  private showError(detail: string): void {
    this.messages.add({
      severity: 'error',
      summary: 'Validación',
      detail,
    });
  }

  onCareerChange(career: Career | null): void {
    this.selectedCareer.set(career);
    this.selectedModule.set(null);

    if (!career) return;

    this.loadModules(career.id);
  }

  onCampusesChange(campus: Campus | null): void {
    this.selectedCampuses.set(campus);
    this.selectedClassroom.set(null);

    if (!campus) return;

    console.log('Campus seleccionado:', campus);

    this.loadClassroom(campus.id);
  }
}
