// samuel y jonathan
// ejercicio30_crear.js
import fs from 'fs';

let Jona = new Date().toISOString();
const contenido = `Log creado: ${Jona}\n`;

fs.writeFile('log.txt', contenido, (err) => {
if (err) {
console.error("Error:", err);
return;
}
let Samu = "Archivo creado exitosamente (CREATE)";
console.log(Samu);
});
