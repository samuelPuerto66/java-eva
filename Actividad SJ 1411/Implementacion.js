// samuel y jonathan
// app.js
import fs from 'fs';
import { Estudiante, RegistroEstudiantes } from './Estudiante.js';

const Jona = new RegistroEstudiantes();

// Agregar estudiantes
Jona.agregar(new Estudiante("Ana", [85, 90, 88]));
Jona.agregar(new Estudiante("Carlos", [78, 82, 80]));
Jona.agregar(new Estudiante("María", [92, 95, 91]));

// Mostrar promedio general
let Samu = Jona.promedioGeneral();
console.log("Promedio general del curso:", Samu);

// Guardar en archivo JSON
fs.writeFile(
'estudiantes.json',
Jona.aJSON(),
(err) => {
if (err) {
console.error("Error al guardar:", err);
return;
}
let Samu2 = "Datos guardados exitosamente en estudiantes.json";
console.log(Samu2);
}
);

// Cargar desde archivo (ejemplo)
fs.readFile('estudiantes.json', 'utf8', (err, Jona2) => {
if (err) {
console.log("Archivo no existe aún");
return;
}

const datosEstudiantes = JSON.parse(Jona2);
console.log("\nDatos cargados desde archivo:");
console.log(datosEstudiantes);
});