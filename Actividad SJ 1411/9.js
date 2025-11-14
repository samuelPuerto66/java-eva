// samuel y jonathan
// ejercicio09.js
function sumarArreglo(Jona) {
let suma = 0;
for (let i = 0; i < Jona.length; i++) {
suma += Jona[i];
}
return suma;
}

let Jona2 = [100, 200, 300, 400, 500];
let Samu = sumarArreglo(Jona2);
console.log("Total:", Samu);
// Salida: 1500
