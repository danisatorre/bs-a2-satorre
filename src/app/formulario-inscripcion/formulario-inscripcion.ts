import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CURSOS } from '../inscripcion';
import { dniValido, edadMinima } from '../validadores';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-formulario-inscripcion',
  templateUrl: './formulario-inscripcion.html',
})
export class FormularioInscripcion {
  protected readonly cursos = CURSOS;

  protected readonly formulario = new FormGroup({
    nombre: new FormControl('', { nonNullable: true, validators: Validators.required }),
    apellidos: new FormControl('', { nonNullable: true, validators: Validators.required }),
    dni: new FormControl('', { nonNullable: true, validators: [Validators.required, dniValido] }),
    correo: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    telefono: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^\d{9}$/)],
    }),
    fechaNacimiento: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, edadMinima(16)],
    }),
    curso: new FormControl('', { nonNullable: true, validators: Validators.required }),
    modalidad: new FormControl('', { nonNullable: true, validators: Validators.required }),
    condiciones: new FormControl(false, {
      nonNullable: true,
      validators: Validators.requiredTrue,
    }),
  });

  protected enviar(): void {
    if (this.formulario.invalid) return;
    console.log(this.formulario.getRawValue());
  }
}