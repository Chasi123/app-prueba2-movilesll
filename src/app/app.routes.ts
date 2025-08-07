import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegistroComponent } from './components/registro/registro.component';
import { CursosComponent } from './components/cursos/cursos.component';
import { CrearCursosComponent } from './components/crear-cursos/crear-cursos.component';

import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },
  { path: 'cursos', component: CursosComponent, canActivate: [AuthGuard] },
  { path: 'crear-curso', component: CrearCursosComponent, canActivate: [AuthGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
