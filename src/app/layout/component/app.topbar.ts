import { Component, inject, ViewChild } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StyleClassModule } from 'primeng/styleclass';
import { Menu, MenuModule } from 'primeng/menu';

import { LayoutService } from '../service/layout.service';
import { AuthFacade } from '../../core/auth/auth.facade';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [RouterModule, CommonModule, StyleClassModule, MenuModule],
  template: `
    <div class="layout-topbar">
      <div class="layout-topbar-logo-container">
        <button
          type="button"
          class="layout-menu-button layout-topbar-action"
          (click)="layoutService.onMenuToggle()"
        >
          <i class="pi pi-bars"></i>
        </button>

        <a class="layout-topbar-logo" routerLink="/">
          <img style="height: 60px;" src="logo_cintdel.jpg" alt="Logo CINTDEL" />
          <span>CINTDEL</span>
        </a>
      </div>

      <div class="layout-topbar-actions">
        <button
          type="button"
          class="layout-topbar-menu-button layout-topbar-action"
          pStyleClass="@next"
          enterFromClass="hidden"
          enterActiveClass="animate-scalein"
          leaveToClass="hidden"
          leaveActiveClass="animate-fadeout"
          [hideOnOutsideClick]="true"
        >
          <i class="pi pi-ellipsis-v"></i>
        </button>

        <div class="layout-topbar-menu hidden lg:block">
          <div class="layout-topbar-menu-content">
            <button type="button" class="layout-topbar-action">
              <i class="pi pi-calendar"></i>
              <span>Calendar</span>
            </button>

            <button type="button" class="layout-topbar-action">
              <i class="pi pi-inbox"></i>
              <span>Messages</span>
            </button>

            <!-- Perfil y cierre de sesión -->
            @if (currentUser()) {
              <button
                type="button"
                class="layout-topbar-action"
                (click)="profileMenu.toggle($event)"
              >
                <i class="pi pi-user"></i>
                <span>{{ currentUser()?.fullName }}</span>
              </button>

              <p-menu #profileMenu [model]="profileMenuItems" [popup]="true" />
            }
          </div>
        </div>
      </div>
    </div>
  `,
})
export class AppTopbar {
  private readonly authFacade = inject(AuthFacade);
  private readonly router = inject(Router);

  @ViewChild('profileMenu') private profileMenu!: Menu;

  readonly currentUser = this.authFacade.currentUser;

  readonly profileMenuItems: MenuItem[] = [
    {
      label: 'Cerrar sesión',
      icon: 'pi pi-sign-out',
      command: () => this.logout(),
    },
  ];

  constructor(public layoutService: LayoutService) {}

  logout(): void {
    this.profileMenu.hide();

    this.authFacade.logout();

    void this.router.navigate(['/auth/login'], {
      replaceUrl: true,
    });
  }

  toggleDarkMode(): void {
    this.layoutService.layoutConfig.update((state) => ({
      ...state,
      darkTheme: !state.darkTheme,
    }));
  }
}
