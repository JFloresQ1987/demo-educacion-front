import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { AuthFacade } from '../../core/auth/auth.facade';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ButtonModule, InputTextModule, PasswordModule, FormsModule, RouterModule],
  template: `
    <div
      class="bg-surface-50 dark:bg-surface-950 flex items-center justify-center min-h-screen min-w-screen overflow-hidden"
    >
      <div class="flex flex-col items-center justify-center w-full px-4">
        <!-- Contenedor principal -->
        <div
          class="w-full max-w-[600px]"
          style="
            border-radius: 56px;
            padding: 0.3rem;
            background: linear-gradient(
              180deg,
              var(--primary-color) 10%,
              rgba(33, 150, 243, 0) 30%
            );
          "
        >
          <div
            class="w-full bg-surface-0 dark:bg-surface-900 py-16 px-8 sm:px-16"
            style="border-radius: 53px"
          >
            <!-- Cabecera -->
            <div class="text-center mb-10">
              <img
                src="logo_cintdel.jpg"
                alt="Logo CINTDEL"
                class="block mx-auto mb-5"
                style="height: 90px; max-width: 100%; object-fit: contain;"
              />

              <div class="text-surface-900 dark:text-surface-0 text-3xl font-medium mb-3">
                Bienvenido
              </div>

              <span class="text-muted-color font-medium">
                Ingrese sus credenciales para continuar
              </span>
            </div>

            <!-- Formulario -->
            <form (ngSubmit)="onSubmit()" class="w-full">
              <!-- Correo -->
              <div class="mb-7">
                <label
                  for="email1"
                  class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-3"
                >
                  Correo Electrónico
                </label>

                <input
                  pInputText
                  id="email1"
                  name="email"
                  type="email"
                  placeholder="Ingrese su correo electrónico"
                  class="w-full"
                  [(ngModel)]="email"
                  autocomplete="username"
                  required
                />
              </div>

              <!-- Contraseña -->
              <div class="mb-5">
                <label
                  for="password1"
                  class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-3"
                >
                  Contraseña
                </label>

                <p-password
                  inputId="password1"
                  name="password"
                  [(ngModel)]="password"
                  placeholder="Ingrese su contraseña"
                  [toggleMask]="true"
                  [fluid]="true"
                  [feedback]="false"
                  autocomplete="current-password"
                  styleClass="w-full"
                  required
                />
              </div>

              <!-- Mensaje de error -->
              @if (errorMessage()) {
                <div class="flex items-center gap-2 text-red-500 text-sm mb-5">
                  <i class="pi pi-exclamation-circle"></i>
                  {{ errorMessage() }}
                </div>
              }

              <!-- Botón -->
              <p-button
                label="Iniciar sesión"
                icon="pi pi-sign-in"
                type="submit"
                styleClass="w-full"
                [disabled]="!email.trim() || !password"
                [loading]="loading()"
              />

              <!-- Pie -->
              <div class="text-center mt-8">
                <span class="text-muted-color text-sm">
                  CINTDEL - Sistema de Gestión Educativa
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class Login {
  private readonly authFacade = inject(AuthFacade);
  private readonly router = inject(Router);

  email = '';
  password = '';

  readonly errorMessage = signal('');
  readonly loading = signal(false);

  onSubmit(): void {
    this.errorMessage.set('');

    this.loading.set(true);

    const authenticated = this.authFacade.login(this.email, this.password);

    this.loading.set(false);

    if (!authenticated) {
      this.errorMessage.set('Correo electrónico o contraseña incorrectos.');
      return;
    }

    this.router.navigate(['/']);
  }
}
