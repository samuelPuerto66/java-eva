// samuel y jonathan
// Crear instancia
const Jona = new GestionTareas();

// Agregar tareas
Jona.agregar("Estudiar JavaScript");
Jona.agregar("Hacer ejercicio");
Jona.agregar("Preparar presentación");

// Mostrar todas
Jona.mostrar();

// Completar primera tarea
Jona.completar(0);

// Mostrar actualizado
Jona.mostrar();

// Mostrar estadísticas
const Samu = Jona.obtenerEstadisticas();
console.log("\n=== ESTADÍSTICAS ===");
console.log(`Total: ${Samu.total}`);
console.log(`Completadas: ${Samu.completadas}`);
console.log(`Pendientes: ${Samu.pendientes}`);