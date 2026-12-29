import { Injectable, signal } from '@angular/core';
import { Inscripcion } from './inscripcion';

@Injectable({ providedIn: 'root' })
export class InscripcionesService {
  private readonly _lista = signal<Inscripcion[]>([]);
  private siguienteId = 1;

  readonly lista = this._lista.asReadonly();

  anadir(datos: Omit<Inscripcion, 'id'>): Inscripcion {
    const nueva = { ...datos, id: this.siguienteId++ };
    this._lista.update((lista) => [...lista, nueva]);
    return nueva;
  }

  eliminar(id: number): void {
    this._lista.update((lista) => lista.filter((inscripcion) => inscripcion.id !== id));
  }
}