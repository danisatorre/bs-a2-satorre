import { AbstractControl, ValidationErrors } from '@angular/forms';

const LETRAS_DNI = 'TRWAGMYFPDXBNJZSQVHLCKE';

export function dniValido(control: AbstractControl): ValidationErrors | null {
  const dni = String(control.value ?? '').trim().toUpperCase();
  if (dni === '') return null;
  if (!/^\d{8}[A-Z]$/.test(dni)) return { dniFormato: true };

  const numero = Number(dni.slice(0, 8));
  return LETRAS_DNI[numero % 23] === dni[8] ? null : { dniLetra: true };
}