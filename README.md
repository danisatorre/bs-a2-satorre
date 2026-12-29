# Formulario de inscripción a un curso

Formulario de inscripción a cursos en tres pasos, con validaciones, resumen en un modal y tabla de inscripciones.

Ejercicio BS-A2 de Diseño de Interfaces Web · Bootstrap y Angular · Dani Satorre

## Instalación y ejecución

Hace falta Node.js en versión LTS.

```bash
npm install
npm start
```

Después, abre http://localhost:4200.

`npm start` ejecuta `ng serve`.

## Estructura de componentes

```
src/app/
├── app.ts / app.html             Cabecera y distribución de la página
├── inscripcion.ts                Interfaz Inscripcion y lista de cursos
├── validadores.ts                Validadores de DNI y de edad mínima
├── inscripciones.ts              Servicio que almacena las inscripciones
├── formulario-inscripcion/       Formulario reactivo, pasos y modal
└── tabla-inscripciones/          Tabla que lee el servicio
```

El formulario y la tabla no se comunican entre sí: los dos usan `InscripcionesService`.

## Decisiones

- **Formulario reactivo:** las reglas están en TypeScript y la plantilla solo las muestra.
- **DNI:** la letra correcta es la que ocupa, en `TRWAGMYFPDXBNJZSQVHLCKE`, la posición del resto de dividir el número entre 23.
- **Edad:** se admite a quien ya ha cumplido 16 años.
- **Errores solo al tocar el campo:** `clase()` y `error()` miran `touched` antes de mostrar nada.
- **Sin localStorage:** las inscripciones llevan datos personales (DNI, teléfono) y el enunciado no pide guardarlas, así que se pierden al recargar.

## Uso de IA y código externo

Los datos de ejemplo y parte de este README se han generado con IA.

La IA también me ha ayudado a saber que clases añadir como por ejemplo en la tabla para que sea responsive y se vea bien en dispositivos móviles.

Documentación oficial de las herramientas:

- Bootstrap: https://getbootstrap.com/docs
- Angular: https://angular.dev