import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const adminGuard: CanActivateFn = () => {
  const router = inject(Router);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  if (user?.isAdmin === true) {
    return true;
  }

  router.navigate(['/home']);
  return false;
};

export const userGuard: CanActivateFn = () => {
  const router = inject(Router);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  if (user?.isAdmin === false) {
    return true;
  }

  router.navigate(['/product']);
  return false;
};
