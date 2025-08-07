import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'horas',
  standalone: true 
})
export class HorasPipe implements PipeTransform {
  transform(valor: number): string {
    return valor === 1 ? '1 hora' : `${valor} horas`;
  }
}
