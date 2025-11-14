// samuel y jonathan
// Auto.js
class Auto {
constructor(Jona, Jona2) {
this.marca = Jona;
this.modelo = Jona2;
}

obtenerDescripcion() {
return `Marca: ${this.marca}, Modelo: ${this.modelo}`;
}
}

const miAuto = new Auto("Toyota", "Corolla");
let Samu = miAuto.obtenerDescripcion();
console.log(Samu);
// "Marca: Toyota, Modelo: Corolla"

export default Auto;
