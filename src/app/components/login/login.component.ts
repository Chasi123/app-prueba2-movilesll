import { Component, inject } from '@angular/core';
import { AuthService } from '../../service/auth.service';
import { Router } from '@angular/router';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { AuthenticaService } from '../../service/auth.service.spec';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule, HttpClientModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
 
  email: string = '';
  password: string = '';
  errror:string= '';

  constructor(private http: HttpClient, private router: Router, private authServicio: AuthService,private authtenticaService: AuthenticaService) {}  

loginUsuario() {

  this.http.get<any[]>(`http://localhost:3000/users?email=${this.email}`)
    .subscribe({
      next: (usuarios) => {
        if (usuarios.length === 0) {
          this.errror = 'Usuario no encontrado';
          alert(this.errror);
          return;
        }

        const usuario = usuarios[0];

        if (usuario.password === this.password) {
          alert('¡Inicio de sesión exitoso!');
          this.errror = '';
          this.authtenticaService.login(); 
          this.router.navigate(['/cursos']);
        } else {
          this.errror = 'Contraseña incorrecta';
          alert(this.errror);
        }
      },
      error: (error) => {
        this.errror = 'Error';
        console.error('Error al intentar iniciar sesión', error);
      }
    });
}
}