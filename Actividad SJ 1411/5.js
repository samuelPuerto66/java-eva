// samuel y jonathan
// ejercicio05.js
const TASA_IMPUESTO = 0.15;

let Jona = prompt("Ingrese el precio:");
let Samu = Number(Jona);

if (!isNaN(Samu)) {
let Samu2 = Samu * TASA_IMPUESTO;
let Samu3 = Samu + Samu2;

console.log("Precio base:", Samu);
console.log("Impuesto (15%):", Samu2.toFixed(2));
console.log("Total a pagar:", Samu3.toFixed(2));
} else {
console.log("Error: Entrada inválida");
}
