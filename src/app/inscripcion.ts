export interface Inscripcion {
  id: number;
  nombre: string;
  apellidos: string;
  dni: string;
  correo: string;
  telefono: string;
  fechaNacimiento: string;
  curso: string;
  modalidad: string;
}

export const CURSOS = [
  'Desarrollo web con Angular',
  'Administración de redes',
  'Ciberseguridad básica',
  'Bases de datos con MySQL',
];