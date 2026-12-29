import { AbstractControl, ValidationErrors } from '@angular/forms';

const LETRAS_DNI = 'TRWAGMYFPDXBNJZSQVHLCKE';

export function dniValido(control: AbstractControl): ValidationErrors | null {
  const dni = String(control.value ?? '').trim().toUpperCase();
  if (dni === '') return null;
  if (!/^\d{8}[A-Z]$/.test(dni)) return { dniFormato: true };

  const numero = Number(dni.slice(0, 8));
  return LETRAS_DNI[numero % 23] === dni[8] ? null : { dniLetra: true };
}

export function calcularEdad(fecha: string, hoy = new Date()): number {
  const [anyo, mes, dia] = fecha.split('-').map(Number);
  const edad = hoy.getFullYear() - anyo;
  const mesActual = hoy.getMonth() + 1;
  const yaCumplio = mesActual > mes || (mesActual === mes && hoy.getDate() >= dia);
  return yaCumplio ? edad : edad - 1;
}

export function edadMinima(minima: number) {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    return calcularEdad(control.value) >= minima ? null : { edadMinima: { minima } };
  };
}