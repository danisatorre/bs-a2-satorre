import { Component } from '@angular/core';
import { FormularioInscripcion } from './formulario-inscripcion/formulario-inscripcion';
import { TablaInscripciones } from './tabla-inscripciones/tabla-inscripciones';

@Component({
  imports: [FormularioInscripcion, TablaInscripciones],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}