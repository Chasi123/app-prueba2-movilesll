import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HorasPipe } from '../../pipes/horas.pipe'; // Asegúrate que esta ruta esté bien
import { CursosService } from '../../service/cursos.service';
import { Curso } from '../../interface/curso';

@Component({
  selector: 'app-cursos',
  standalone: true,
  imports: [CommonModule, HorasPipe], 
  templateUrl: './cursos.component.html',
  styleUrls: ['./cursos.component.css']
})
export class CursosComponent implements OnInit {
  cursos: Curso[] = [];

  constructor(private cursoService: CursosService) {}

  ngOnInit(): void {
    this.cursoService.obtenerCursos().subscribe({
      next: (data) => this.cursos = data,
      error: (err) => console.error('Error al obtener cursos:', err)
    });
  }
}
