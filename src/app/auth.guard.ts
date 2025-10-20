import { CanActivateFn,Router,CanActivateChildFn } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn | CanActivateChildFn  = (route, state) => {
  const token = localStorage.getItem('authToken');
  const router = inject(Router)
  if (token) {
    return true;
  }else{
    return router.createUrlTree(['/login']); // redirect ไป /login

  }
};
