// samuel y jonathan
// ejercicio32_leer.js
import fs from 'fs';

fs.readFile('log.txt', 'utf8', (err, Jona) => {
if (err) {
console.error("Error al leer:", err);
return;
}

let Samu = "=== Contenido de log.txt ===";
console.log(Samu);
console.log(Jona);
let Samu2 = "============================";
console.log(Samu2);
});
