import { DatePipe } from '@angular/common';
import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CURSOS, Inscripcion } from '../inscripcion';
import { InscripcionesService } from '../inscripciones';
import { dniValido, edadMinima } from '../validadores';

declare const bootstrap: {
  Modal: { getOrCreateInstance(elemento: Element): { show(): void } };
};

// Campos que se comprueban antes de pasar de un paso al siguiente
const CAMPOS_POR_PASO = [
  ['nombre', 'apellidos', 'dni', 'fechaNacimiento'],
  ['correo', 'telefono'],
  ['curso', 'modalidad', 'condiciones'],
];

@Component({
  imports: [ReactiveFormsModule, DatePipe],
  selector: 'app-formulario-inscripcion',
  templateUrl: './formulario-inscripcion.html',
})
export class FormularioInscripcion {
  private readonly servicio = inject(InscripcionesService);
  protected readonly cursos = CURSOS;
  protected readonly resumen = signal<Inscripcion | null>(null);
  private readonly modal = viewChild.required<ElementRef<HTMLElement>>('modal');
  protected readonly pasos = ['Datos personales', 'Contacto', 'Curso'];
  protected readonly paso = signal(0);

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

  protected siguiente(): void {
    const controles = CAMPOS_POR_PASO[this.paso()].map((campo) => this.formulario.get(campo)!);
    controles.forEach((control) => control.markAsTouched());
    if (controles.every((control) => control.valid)) this.paso.update((n) => n + 1);
  }

  protected anterior(): void {
    this.paso.update((n) => n - 1);
  }

  protected enviar(): void {
    if (this.formulario.invalid) return;
    const { condiciones, ...datos } = this.formulario.getRawValue();
    const guardada = this.servicio.anadir({ ...datos, dni: datos.dni.trim().toUpperCase() });
    this.resumen.set(guardada);
    bootstrap.Modal.getOrCreateInstance(this.modal().nativeElement).show();
    this.formulario.reset();
    this.paso.set(0);
  }
}