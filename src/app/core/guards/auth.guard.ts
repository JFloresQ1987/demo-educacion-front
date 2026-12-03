import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthFacade } from '../auth/auth.facade';

export const authGuard: CanActivateFn = async () => {
  const auth = inject(AuthFacade);
  const router = inject(Router);

  // no hay token
  if (!auth.isAuthenticated()) {
    return router.createUrlTree(['/auth/login']);
  }

  // hidrata usuario/roles
  await auth.initSession();

  // usuario inválido
  if (!auth.isLogged()) {
    return router.createUrlTree(['/auth/login']);
  }

  return true;
};
