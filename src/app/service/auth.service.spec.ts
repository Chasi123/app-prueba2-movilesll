import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthenticaService {
  private autenticado = false;

  login() {
    this.autenticado = true;
  }

  logout() {
    this.autenticado = false;
  }

  estaAutenticado(): boolean {
    return this.autenticado;
  }
}
