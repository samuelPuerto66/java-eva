// samuel y jonathan
// ejercicio34_eliminar.js
import fs from 'fs';

const Jona = "temporal.txt";

if (fs.existsSync(Jona)) {
try {
fs.unlinkSync(Jona);
let Samu = `Archivo '${Jona}' eliminado exitosamente`;
console.log(Samu);
} catch (err) {
console.error("Error al eliminar:", err);
}
} else {
let Samu2 = `El archivo '${Jona}' no existe`;
console.log(Samu2);
}
