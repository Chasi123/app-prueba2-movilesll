import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';


@Component({
  selector: 'app-crear-cursos',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './crear-cursos.component.html',
  styleUrl: './crear-cursos.component.css'
})
export class CrearCursosComponent {
  cursoForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.cursoForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      descripcion: ['', [Validators.required, Validators.minLength(10)]],
      duracion: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      nivel: ['', Validators.required],
      categoria: ['', Validators.required],  // Cambié a string si quieres
      fechaInicio: ['', Validators.required],  // Añadí campo fechaInicio
    });
  }

  crearCurso() {
    if (this.cursoForm.valid) {
      console.log('Curso creado:', this.cursoForm.value);
      alert('Curso creado exitosamente');
      this.cursoForm.reset();
    } else {
      alert('Por favor, complete todos los campos correctamente');
    }
  }

  get nombre() {
    return this.cursoForm.get('nombre');
  }
  get descripcion() {
    return this.cursoForm.get('descripcion');
  }
  get duracion() {
    return this.cursoForm.get('duracion');
  }
  get nivel() {
    return this.cursoForm.get('nivel');
  }
  get categoria() {
    return this.cursoForm.get('categoria');
  }
  get fechaInicio() {
    return this.cursoForm.get('fechaInicio');
  }
}
