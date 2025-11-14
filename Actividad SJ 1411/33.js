// samuel y jonathan
// ejercicio33_actualizar.js
import fs from 'fs';

function actualizarContenido(Jona) {
fs.writeFile('log.txt', Jona, (err) => {
if (err) {
console.error("Error:", err);
return;
}
let Samu = "Archivo actualizado (UPDATE)";
console.log(Samu);
});
}

const Jona2 =
"Registro actualizado: " +
new Date().toLocaleString() + "\n";

actualizarContenido(Jona2);
