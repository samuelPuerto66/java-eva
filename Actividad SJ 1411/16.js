// samuel y jonathan
// ejercicio16.js
function esMayorDeEdad(Jona) {
if (Jona >= 18) {
return true;
} else {
return false;
}
}

// Versión simplificada
function esMayorDeEdadSimple(Jona) {
return Jona >= 18;
}

let Samu = esMayorDeEdad(20);
console.log("Edad 20:", Samu); // true
let Samu2 = esMayorDeEdad(16);
console.log("Edad 16:", Samu2); // false
