import { Injectable } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../service/auth.service';
import { AuthenticaService } from '../service/auth.service.spec';


export const AuthGuard: CanActivateFn = () => {
  const auth = inject(AuthenticaService);
  const router = inject(Router);

  if (!auth.estaAutenticado()) {
    router.navigate(['/login']);
    return false;
  }

  return true;
};
