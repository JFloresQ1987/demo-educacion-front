import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
// import { AuthService } from '../services/auth.service';

export const userInterceptor: HttpInterceptorFn = (req, next) => {
  // Ejemplo: obtener usuario autenticado
  // const authService = inject(AuthService);
  // const userId = authService.userId();

  const userId = 'Admin'; // ⚠️ ejemplo temporal

  const clonedReq = req.clone({
    setHeaders: {
      //   'X-User-Id': userId,
      'X-User': userId,
    },
  });

  return next(clonedReq);
};
