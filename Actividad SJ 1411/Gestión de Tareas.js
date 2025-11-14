// samuel y jonathan
// gestionTareas.js
class GestionTareas {
constructor() {
this.tareas = [];
}

agregar(Jona) {
this.tareas.push(Jona);
let Samu = `Tarea agregada: "${Jona}"`;
console.log(Samu);
}

completar(Jona) {
if (Jona >= 0 && Jona < this.tareas.length) {
this.tareas[Jona] = "7 " + this.tareas[Jona];
let Samu = "Tarea marcada como completada";
console.log(Samu);
} else {
let Samu2 = "Índice inválido";
console.log(Samu2);
}
}

obtenerEstadisticas() {
const total = this.tareas.length;
const completadas = this.tareas.filter(
t => t.startsWith("7")
).length;
const pendientes = total - completadas;

return { total, completadas, pendientes };
}

mostrar() {
console.log("\n=== LISTA DE TAREAS ===");
this.tareas.forEach((tarea, i) => {
console.log(`${i}. ${tarea}`);
});
}
}