import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter } from '@angular/router';
import Aura from '@primeuix/themes/aura';
import { providePrimeNG } from 'primeng/config';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { userInterceptor } from './core/interceptors/user.interceptor';
import { ConfirmationService, MessageService } from 'primeng/api';
import { PRIME_NG_ES } from './core/i18n/primeng-es';
import { API_URL } from './core/tokens/api-url.token';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideAnimationsAsync(),
    {
      provide: API_URL,
      useValue: 'http://localhost:3000/api/v1',
    },
    providePrimeNG({ theme: { preset: Aura, options: { darkModeSelector: '.app-dark' } } }),
    provideHttpClient(withInterceptors([userInterceptor])),
    MessageService,
    ConfirmationService,
    providePrimeNG({
      ripple: true,
      translation: PRIME_NG_ES,
    }),
  ],
};
