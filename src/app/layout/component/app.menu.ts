import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuItem } from 'primeng/api';

import { AppMenuitem } from './app.menuitem';
import { AuthFacade } from '../../core/auth/auth.facade';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, AppMenuitem, RouterModule],
  template: `
    <ul class="layout-menu">
      <ng-container *ngFor="let item of model(); let i = index">
        <li app-menuitem *ngIf="!item.separator" [item]="item" [index]="i" [root]="true"></li>

        <li *ngIf="item.separator" class="menu-separator"></li>
      </ng-container>
    </ul>
  `,
})
export class AppMenu {
  private readonly authFacade = inject(AuthFacade);

  readonly model = computed<MenuItem[]>(() => {
    const role = this.authFacade.currentUser()?.role;

    switch (role) {
      case 'ADMIN':
        return this.getAdminMenu();

      // case 'DOCENTE':
      //   return this.getDocenteMenu();

      case 'SECRETARIA':
        return this.getSecretariaMenu();

      case 'ESTUDIANTE':
        return this.getEstudianteMenu();

      default:
        return [];
    }
  });

  /**
   * Menú del administrador.
   */
  private getAdminMenu(): MenuItem[] {
    return [
      {
        label: 'Home',
        items: [
          {
            label: 'Dashboard',
            icon: 'pi pi-fw pi-home',
            routerLink: ['/'],
          },
        ],
      },
      {
        label: 'Sistema de Gestión Educativa',
        icon: 'pi pi-fw pi-briefcase',
        items: [
          {
            label: 'Gestión de Horario de Clases',
            icon: 'pi pi-fw pi-calendar-plus',
            routerLink: ['/pages/gestion-horario'],
          },
          {
            label: 'Horario del Estudiante',
            icon: 'pi pi-fw pi-calendar',
            routerLink: ['/pages/horario-estudiante'],
          },
          {
            label: 'Comprobante de Pago',
            icon: 'pi pi-fw pi-receipt',
            routerLink: ['/pages/comprobante-pago'],
          },
        ],
      },
    ];
  }

  // /**
  //  * Menú del docente.
  //  */
  // private getDocenteMenu(): MenuItem[] {
  //   return [
  //     {
  //       label: 'Home',
  //       items: [
  //         {
  //           label: 'Dashboard',
  //           icon: 'pi pi-fw pi-home',
  //           routerLink: ['/'],
  //         },
  //       ],
  //     },
  //     {
  //       label: 'Sistema de Gestión Educativa',
  //       icon: 'pi pi-fw pi-briefcase',
  //       items: [
  //         {
  //           label: 'Estudiante',
  //           icon: 'pi pi-fw pi-id-card',
  //           routerLink: ['/pages/horario'],
  //         },
  //       ],
  //     },
  //   ];
  // }

  private getSecretariaMenu(): MenuItem[] {
    return [
      {
        label: 'Home',
        items: [
          {
            label: 'Dashboard',
            icon: 'pi pi-fw pi-home',
            routerLink: ['/'],
          },
        ],
      },
      {
        label: 'Sistema de Gestión Educativa',
        icon: 'pi pi-fw pi-briefcase',
        items: [
          {
            label: 'Comprobante de Pago',
            icon: 'pi pi-fw pi-receipt',
            routerLink: ['/pages/comprobante-pago'],
          },
        ],
      },
    ];
  }

  private getEstudianteMenu(): MenuItem[] {
    return [
      {
        label: 'Home',
        items: [
          {
            label: 'Dashboard',
            icon: 'pi pi-fw pi-home',
            routerLink: ['/'],
          },
        ],
      },
      {
        label: 'Sistema de Gestión Educativa',
        icon: 'pi pi-fw pi-briefcase',
        items: [
          {
            label: 'Horario del Estudiante',
            icon: 'pi pi-fw pi-calendar',
            routerLink: ['/pages/horario-estudiante'],
          },
        ],
      },
    ];
  }
}
