// samuel y jonathan
// Estudiante.js
export class Estudiante {
constructor(Jona, Jona2) {
this.nombre = Jona;
this.calificaciones = Jona2;
}

promedio() {
const suma = this.calificaciones.reduce(
(acc, cal) => acc + cal, 0
);
return (suma / this.calificaciones.length).toFixed(2);
}
}

export class RegistroEstudiantes {
constructor() {
this.estudiantes = [];
}

agregar(Jona) {
this.estudiantes.push(Jona);
}

buscar(Jona) {
return this.estudiantes.find(e => e.nombre === Jona);
}

promedioGeneral() {
const promedios = this.estudiantes.map(e =>
parseFloat(e.promedio())
);
const suma = promedios.reduce((a, b) => a + b, 0);
return (suma / promedios.length).toFixed(2);
}

aJSON() {
return JSON.stringify(this.estudiantes, null, 2);
}
}