import { Component } from '@angular/core';

interface AcademicStat {
  title: string;
  value: string;
  description: string;
  icon: string;
  color: string;
  iconColor: string;
  trend: string;
}

interface AcademicActivity {
  title: string;
  description: string;
  time: string;
  icon: string;
  color: string;
}

interface Announcement {
  title: string;
  description: string;
  date: string;
  type: string;
  color: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  template: `
    <div class="flex flex-col gap-6">
      <!-- HERO / BIENVENIDA -->
      <section
        class="relative overflow-hidden rounded-2xl
                       bg-gradient-to-br from-indigo-950
                       via-cyan-900 to-violet-800
                       p-6 md:p-8 text-white shadow-lg"
      >
        <!-- Decoración -->
        <div
          class="absolute -right-12 -top-16
                            h-64 w-64 rounded-full
                            bg-white/5"
        ></div>

        <div
          class="absolute right-28 -bottom-24
                            h-56 w-56 rounded-full
                            bg-violet-400/10"
        ></div>

        <div
          class="relative z-10 grid grid-cols-1
                            items-center gap-6 lg:grid-cols-5"
        >
          <div class="lg:col-span-3">
            <div
              class="mb-5 flex flex-wrap
                                    items-center gap-2"
            >
              <span
                class="rounded-full
                                         border border-white/20
                                         bg-white/10 px-3 py-1
                                         text-xs font-semibold
                                         tracking-wide text-blue-100"
              >
                <i class="pi pi-sparkles mr-1"></i>
                SISTEMA DE GESTIÓN EDUCATIVA
              </span>

              <span
                class="rounded-full
                                         bg-emerald-400/15 px-3 py-1
                                         text-xs font-medium
                                         text-emerald-200"
              >
                Ciclo académico 2026-II
              </span>
            </div>

            <h1
              class="text-2xl font-bold
                                   leading-tight md:text-4xl"
              style="color: white;"
            >
              ¡Bienvenido a tu espacio académico!
            </h1>

            <p
              class="mt-4 max-w-xl text-sm
                                  leading-relaxed text-blue-100
                                  md:text-base"
            >
              Un espacio diseñado para organizar, gestionar y acompañar cada etapa del proceso
              educativo. Construimos juntos un futuro lleno de oportunidades.
            </p>

            <div
              class="mt-6 flex flex-wrap
                                    items-center gap-4
                                    text-sm text-blue-100"
            >
              <span class="flex items-center gap-2">
                <i class="pi pi-calendar"></i>
                Año académico 2026
              </span>

              <span class="flex items-center gap-2">
                <i class="pi pi-clock"></i>
                Gestión académica
              </span>
            </div>
          </div>

          <div
            class="hidden justify-center
                                lg:col-span-2 lg:flex"
          >
            <div
              class="flex h-48 w-48 items-center
                                    justify-center rounded-full
                                    border border-white/20
                                    bg-white/10 shadow-2xl
                                    backdrop-blur-sm"
            >
              <div
                class="flex h-36 w-36
                                        items-center justify-center
                                        rounded-full bg-white/10"
              >
                <i
                  class="pi pi-graduation-cap
                                          text-8xl text-white"
                ></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- INDICADORES -->
      <section class="flex flex-col gap-4">
        <div>
          <h2
            class="text-xl font-bold
                               text-surface-900
                               dark:text-surface-0"
          >
            Resumen académico
          </h2>

          <p class="mt-1 text-sm text-surface-500">
            Indicadores generales de la institución educativa.
          </p>
        </div>

        <div
          class="grid grid-cols-1 gap-4
                            sm:grid-cols-2 xl:grid-cols-4"
        >
          @for (stat of stats; track stat.title) {
            <article
              class="rounded-xl border border-surface
                                   bg-surface p-5 shadow-sm
                                   transition-all duration-200
                                   hover:-translate-y-1
                                   hover:shadow-md"
            >
              <div
                class="flex items-center
                                        justify-between"
              >
                <div
                  class="flex h-12 w-12
                                           items-center justify-center
                                           rounded-xl"
                  [class]="stat.color"
                >
                  <i [class]="stat.icon" [class]="stat.iconColor" class="text-xl"></i>
                </div>

                <span
                  class="rounded-full
                                             bg-emerald-50 px-2 py-1
                                             text-xs font-semibold
                                             text-emerald-700
                                             dark:bg-emerald-950
                                             dark:text-emerald-300"
                >
                  <i class="pi pi-arrow-up-right mr-1"></i>
                  {{ stat.trend }}
                </span>
              </div>

              <div class="mt-4">
                <p
                  class="text-sm font-medium
                                          text-surface-500"
                >
                  {{ stat.title }}
                </p>

                <h3
                  class="mt-1 text-3xl font-bold
                                           tracking-tight
                                           text-surface-900
                                           dark:text-surface-0"
                >
                  {{ stat.value }}
                </h3>

                <p
                  class="mt-2 text-xs
                                          text-surface-400"
                >
                  {{ stat.description }}
                </p>
              </div>
            </article>
          }
        </div>
      </section>

      <!-- CONTENIDO PRINCIPAL -->
      <section
        class="grid grid-cols-1 gap-6
                            xl:grid-cols-3"
      >
        <!-- ACTIVIDADES -->
        <div
          class="rounded-xl border border-surface
                            bg-surface p-5 shadow-sm
                            xl:col-span-2"
        >
          <div
            class="mb-5 flex items-center
                                justify-between"
          >
            <div>
              <h2
                class="text-lg font-bold
                                       text-surface-900
                                       dark:text-surface-0"
              >
                Actividad académica
              </h2>

              <p
                class="mt-1 text-sm
                                      text-surface-500"
              >
                Programación y actividades destacadas.
              </p>
            </div>

            <div
              class="flex h-10 w-10
                                    items-center justify-center
                                    rounded-xl bg-blue-50
                                    text-blue-600
                                    dark:bg-blue-950"
            >
              <i class="pi pi-calendar text-lg"></i>
            </div>
          </div>

          <div class="flex flex-col gap-4">
            @for (activity of activities; track activity.title) {
              <div
                class="flex items-start gap-4
                                        rounded-xl bg-surface-50
                                        p-4 dark:bg-surface-800"
              >
                <div
                  class="flex h-11 w-11 shrink-0
                                           items-center justify-center
                                           rounded-xl"
                  [class]="activity.color"
                >
                  <i [class]="activity.icon" class="text-lg"></i>
                </div>

                <div class="min-w-0 flex-1">
                  <h3
                    class="text-sm font-semibold
                                               text-surface-900
                                               dark:text-surface-0"
                  >
                    {{ activity.title }}
                  </h3>

                  <p
                    class="mt-1 text-xs
                                              leading-relaxed
                                              text-surface-500"
                  >
                    {{ activity.description }}
                  </p>

                  <span
                    class="mt-2 inline-flex
                                                 items-center gap-1
                                                 text-xs font-medium
                                                 text-primary"
                  >
                    <i class="pi pi-clock"></i>
                    {{ activity.time }}
                  </span>
                </div>
              </div>
            }
          </div>
        </div>

        <!-- AVISOS -->
        <div
          class="rounded-xl border border-surface
                            bg-surface p-5 shadow-sm"
        >
          <div class="mb-5 flex items-center gap-3">
            <div
              class="flex h-10 w-10
                                    items-center justify-center
                                    rounded-xl bg-amber-50
                                    text-amber-600
                                    dark:bg-amber-950"
            >
              <i class="pi pi-megaphone text-lg"></i>
            </div>

            <div>
              <h2
                class="text-lg font-bold
                                       text-surface-900
                                       dark:text-surface-0"
              >
                Avisos importantes
              </h2>

              <p class="text-xs text-surface-500">Comunicados institucionales</p>
            </div>
          </div>

          <div class="flex flex-col gap-5">
            @for (announcement of announcements; track announcement.title) {
              <article
                class="border-b border-surface
                                            pb-4 last:border-0
                                            last:pb-0"
              >
                <div class="mb-2">
                  <span
                    class="rounded-md px-2 py-1
                                               text-[10px] font-bold
                                               uppercase tracking-wide"
                    [class]="announcement.color"
                  >
                    {{ announcement.type }}
                  </span>
                </div>

                <h3
                  class="text-sm font-semibold
                                           text-surface-900
                                           dark:text-surface-0"
                >
                  {{ announcement.title }}
                </h3>

                <p
                  class="mt-1 text-xs leading-relaxed
                                          text-surface-500"
                >
                  {{ announcement.description }}
                </p>

                <p
                  class="mt-2 text-[11px]
                                          text-surface-400"
                >
                  <i class="pi pi-calendar mr-1"></i>
                  {{ announcement.date }}
                </p>
              </article>
            }
          </div>
        </div>
      </section>

      <!-- MENSAJE INSTITUCIONAL -->
      <section
        class="relative overflow-hidden rounded-2xl
                       border border-indigo-100
                       bg-gradient-to-r from-indigo-50
                       via-blue-50 to-violet-50
                       p-6 dark:border-indigo-900
                       dark:from-indigo-950/40
                       dark:via-blue-950/30
                       dark:to-violet-950/40"
      >
        <div
          class="relative z-10 flex flex-col
                            items-start gap-4 md:flex-row
                            md:items-center"
        >
          <div
            class="flex h-14 w-14 shrink-0
                                items-center justify-center
                                rounded-2xl bg-white
                                text-indigo-600 shadow-sm
                                dark:bg-surface-800
                                dark:text-indigo-300"
          >
            <i class="pi pi-sparkles text-2xl"></i>
          </div>

          <div>
            <h2
              class="text-lg font-bold
                                   text-indigo-950
                                   dark:text-indigo-200"
            >
              La educación transforma vidas
            </h2>

            <p
              class="mt-1 max-w-3xl text-sm
                                  leading-relaxed
                                  text-slate-600
                                  dark:text-surface-300"
            >
              Nuestro compromiso es brindar herramientas que faciliten la gestión educativa,
              promuevan la organización académica y contribuyan a una educación de calidad.
            </p>
          </div>
        </div>

        <i
          class="pi pi-book absolute -bottom-8
                          -right-4 text-8xl
                          text-indigo-900/5
                          dark:text-white/5"
        ></i>
      </section>

      <!-- FOOTER -->
      <footer class="pb-2 text-center">
        <p class="text-xs text-surface-400">
          Sistema de Gestión Educativa · Construyendo oportunidades a través de la educación.
        </p>
      </footer>
    </div>
  `,
})
export class Dashboard {
  // Datos ficticios para demostración visual.
  readonly stats: AcademicStat[] = [
    {
      title: 'Estudiantes registrados',
      value: '1,250',
      description: 'Comunidad estudiantil',
      icon: 'pi pi-users',
      color: 'bg-blue-100 dark:bg-blue-950',
      iconColor: 'text-blue-600 dark:text-blue-300',
      trend: '+12%',
    },
    {
      title: 'Docentes',
      value: '48',
      description: 'Equipo académico',
      icon: 'pi pi-graduation-cap',
      color: 'bg-emerald-100 dark:bg-emerald-950',
      iconColor: 'text-emerald-600 dark:text-emerald-300',
      trend: '+5%',
    },
    {
      title: 'Cursos disponibles',
      value: '36',
      description: 'Oferta académica',
      icon: 'pi pi-book',
      color: 'bg-violet-100 dark:bg-violet-950',
      iconColor: 'text-violet-600 dark:text-violet-300',
      trend: '+8%',
    },
    {
      title: 'Horarios registrados',
      value: '124',
      description: 'Programación de clases',
      icon: 'pi pi-calendar-check',
      color: 'bg-orange-100 dark:bg-orange-950',
      iconColor: 'text-orange-600 dark:text-orange-300',
      trend: '+10%',
    },
  ];

  readonly activities: AcademicActivity[] = [
    {
      title: 'Programación de clases',
      description: 'Organización de horarios del periodo académico.',
      time: 'Lunes a viernes',
      icon: 'pi pi-calendar-plus',
      color: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
    },
    {
      title: 'Actividades académicas',
      description: 'Desarrollo de sesiones y actividades educativas.',
      time: 'Durante el ciclo académico',
      icon: 'pi pi-book',
      color: 'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300',
    },
    {
      title: 'Gestión administrativa',
      description: 'Organización y control de procesos institucionales.',
      time: 'Gestión permanente',
      icon: 'pi pi-briefcase',
      color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
    },
    {
      title: 'Emisión de comprobantes',
      description: 'Registro y emisión de comprobantes de pago.',
      time: 'Según requerimiento',
      icon: 'pi pi-receipt',
      color: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300',
    },
  ];

  readonly announcements: Announcement[] = [
    {
      title: 'Inicio del ciclo académico',
      description: 'Se da inicio a las actividades correspondientes al nuevo periodo académico.',
      date: '01 de diciembre de 2026',
      type: 'Académico',
      color: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
    },
    {
      title: 'Actualización de horarios',
      description: 'Se recuerda mantener actualizada la programación de clases.',
      date: '03 de diciembre de 2026',
      type: 'Importante',
      color: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
    },
    {
      title: 'Organización institucional',
      description: 'Fortalecemos nuestros procesos de gestión educativa.',
      date: '05 de diciembre de 2026',
      type: 'Institucional',
      color: 'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300',
    },
  ];
}

// import { Component } from '@angular/core';
// import { NotificationsWidget } from './components/notificationswidget';
// import { StatsWidget } from './components/statswidget';
// import { RecentSalesWidget } from './components/recentsaleswidget';
// import { BestSellingWidget } from './components/bestsellingwidget';
// import { RevenueStreamWidget } from './components/revenuestreamwidget';

// @Component({
//     selector: 'app-dashboard',
//     imports: [StatsWidget, RecentSalesWidget, BestSellingWidget, RevenueStreamWidget, NotificationsWidget],
//     template: `
//         <div class="grid grid-cols-12 gap-8">
//             <app-stats-widget class="contents" />
//             <div class="col-span-12 xl:col-span-6">
//                 <app-recent-sales-widget />
//                 <app-best-selling-widget />
//             </div>
//             <div class="col-span-12 xl:col-span-6">
//                 <app-revenue-stream-widget />
//                 <app-notifications-widget />
//             </div>
//         </div>
//     `
// })
// export class Dashboard {}
