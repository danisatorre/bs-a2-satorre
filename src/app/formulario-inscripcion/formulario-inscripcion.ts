import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CURSOS } from '../inscripcion';
import { InscripcionesService } from '../inscripciones';
import { dniValido, edadMinima } from '../validadores';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-formulario-inscripcion',
  templateUrl: './formulario-inscripcion.html',
})
export class FormularioInscripcion {
  private readonly servicio = inject(InscripcionesService);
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

  // Clases de Bootstrap según el estado del campo
  protected clase(campo: string): string {
    const control = this.formulario.get(campo)!;
    if (!control.touched) return '';
    return control.valid ? 'is-valid' : 'is-invalid';
  }

  // Mensaje del primer error del campo, o cadena vacía si no hay que mostrar nada
  protected error(campo: string): string {
    const control = this.formulario.get(campo)!;
    if (!control.touched || control.valid) return '';
    if (control.hasError('required')) return 'Este campo es obligatorio.';
    if (control.hasError('email')) return 'El correo no tiene un formato válido.';
    if (control.hasError('pattern')) return 'El teléfono debe tener 9 dígitos.';
    if (control.hasError('dniFormato')) return 'Escribe 8 números y una letra.';
    if (control.hasError('dniLetra')) return 'La letra no corresponde a ese número.';
    if (control.hasError('edadMinima')) return 'Debes tener al menos 16 años.';
    return 'Revisa este campo.';
  }

  protected enviar(): void {
    if (this.formulario.invalid) return;
    const { condiciones, ...datos } = this.formulario.getRawValue();
    this.servicio.anadir({ ...datos, dni: datos.dni.trim().toUpperCase() });
    this.formulario.reset();
  }
}