// samuel y jonathan
// ejercicio18.js
const verificarAcceso = (Jona) =>
Jona >= 18 ? "Permitido" :
"Denegado";

let Samu = verificarAcceso(17);
console.log("17 años:", Samu);
// "Denegado"

let Samu2 = verificarAcceso(35);
console.log("35 años:", Samu2);
// "Permitido"
