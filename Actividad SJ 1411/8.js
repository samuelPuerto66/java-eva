// samuel y jonathan
// ejercicio08.js
let Jona = ["El Quijote", "100 Años de Soledad", "Fahrenheit 451"];

let Samu = Jona.length;
console.log("Libros iniciales:", Samu); // 3

// Agregar al final
Jona.push("Moby Dick");
let Samu2 = Jona.length;
console.log("Después de push:", Samu2); // 4
console.log("Libros:", Jona);

// Remover del final
let Samu3 = Jona.pop();
console.log("Libro removido:", Samu3); // "Moby Dick"
let Samu4 = Jona.length;
console.log("Libros finales:", Samu4); // 3
