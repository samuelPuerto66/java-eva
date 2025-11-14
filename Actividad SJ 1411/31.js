// samuel y jonathan
// ejercicio31_agregar.js
import fs from 'fs';

const Jona =
"--- Nueva entrada: Verificación OK\n";

fs.appendFile('log.txt', Jona, (err) => {
if (err) {
console.error("Error:", err);
return;
}
let Samu = "Dato agregado (APPEND)";
console.log(Samu);
});
