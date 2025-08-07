import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() { }
  private usuarioValido = {
    usuario: 'admin',
    password: '123456789'
  }


  login = (usuario: string, passwprd: string) => {
    if (usuario == this.usuarioValido.usuario && passwprd == this.usuarioValido.password) {
      localStorage.setItem('user', usuario)
      return true;
    }
    return false
  }

  sesionIniciada = () => {
    return localStorage.getItem('user') != null;
  }

  logout = () => {
    localStorage.removeItem('user');
  }
};
