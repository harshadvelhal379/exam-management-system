import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const adminGuard: CanActivateFn = () => {
  const router = inject(Router);
  const user = localStorage.getItem('user');

  if (!user) {
    router.navigate(['/login']);
    return false;
  }

  const parsedUser = JSON.parse(user);

  if (!parsedUser.isAdmin) {
    router.navigate(['/home']);
    return false;
  }


  return true;
};
