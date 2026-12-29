import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CURSOS } from '../inscripcion';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-formulario-inscripcion',
  templateUrl: './formulario-inscripcion.html',
})
export class FormularioInscripcion {
  protected readonly cursos = CURSOS;

  protected readonly formulario = new FormGroup({
    nombre: new FormControl('', { nonNullable: true }),
    apellidos: new FormControl('', { nonNullable: true }),
    dni: new FormControl('', { nonNullable: true }),
    correo: new FormControl('', { nonNullable: true }),
    telefono: new FormControl('', { nonNullable: true }),
    fechaNacimiento: new FormControl('', { nonNullable: true }),
    curso: new FormControl('', { nonNullable: true }),
    modalidad: new FormControl('', { nonNullable: true }),
    condiciones: new FormControl(false, { nonNullable: true }),
  });

  protected enviar(): void {
    console.log(this.formulario.getRawValue());
  }
}