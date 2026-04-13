import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const auth = inject(AuthService);

  return auth.isAuthenticated() ? true : router.createUrlTree(['/login']);
};

export const guestGuard : CanActivateFn = () => {
  const router = inject(Router);
  const auth = inject(AuthService);

  return auth.isAuthenticated() ?router.createUrlTree(['/home']) : true;
}
