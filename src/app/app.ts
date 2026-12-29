import { Component } from '@angular/core';
import { FormularioInscripcion } from './formulario-inscripcion/formulario-inscripcion';

@Component({
  imports: [FormularioInscripcion],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}