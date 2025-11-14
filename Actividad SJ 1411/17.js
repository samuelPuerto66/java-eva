// samuel y jonathan
// ejercicio17.js
function clasificarTemperatura(Jona) {
if (Jona >= 14 && Jona < 32) {
return "Temperatura baja";
} else if (Jona >= 32 && Jona < 68) {
return "Temperatura adecuada";
} else if (Jona >= 68 && Jona < 96) {
return "Temperatura alta";
} else {
return "Temperatura desconocida";
}
}

// Pruebas
let Samu = clasificarTemperatura(25);
console.log(Samu); // "Temperatura baja"
let Samu2 = clasificarTemperatura(50);
console.log(Samu2); // "Temperatura adecuada"
let Samu3 = clasificarTemperatura(85);
console.log(Samu3); // "Temperatura alta"
