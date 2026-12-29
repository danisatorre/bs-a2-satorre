import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { InscripcionesService } from '../inscripciones';

@Component({
  imports: [DatePipe],
  selector: 'app-tabla-inscripciones',
  templateUrl: './tabla-inscripciones.html',
})
export class TablaInscripciones {
  protected readonly servicio = inject(InscripcionesService);
}