// samuel y jonathan
// ejercicio12.js
let Jona = ["Cliente A", "Cliente B", "Cliente C"];
let Samu = Jona;
console.log("Cola inicial:", Samu);

// Atender al primer cliente
let Samu2 = Jona.shift();
console.log("Cliente atendido:", Samu2);
console.log("Cola después de shift:", Jona);

// Cliente prioritario al inicio
Jona.unshift("Cliente Prioritario");
let Samu3 = Jona;
console.log("Cola final:", Samu3);