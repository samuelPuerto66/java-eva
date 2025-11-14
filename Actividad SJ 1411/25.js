// samuel y jonathan
// Composición.js
class Direccion {
constructor(Jona, Jona2) {
this.calle = Jona;
this.codigoPostal = Jona2;
}
}

class Cliente {
constructor(Jona, Jona2) {
this.nombre = Jona;
this.direccion = Jona2;
}

mostrarUbicacion() {
let Samu = `${this.nombre} vive en:
${this.direccion.calle},
CP ${this.direccion.codigoPostal}`;
console.log(Samu);
}
}

const miDireccion = new Direccion(
"Avenida Central 456", "10101"
);
const juan = new Cliente("Juan Pérez", miDireccion);
juan.mostrarUbicacion();
