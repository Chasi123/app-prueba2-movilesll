import { Injectable } from '@angular/core';
import { Curso } from '../interface/curso';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CursosService {

  @Injectable({ providedIn: 'root' })

  private api = 'http://localhost:3000/cursos';

  constructor(private http: HttpClient) { }

  obtenerCursos(): Observable<Curso[]> {
    return this.http.get<Curso[]>(this.api);
  }

  crearCurso(curso: Curso): Observable<Curso> {
    return this.http.post<Curso>(this.api, curso);
  }
}

