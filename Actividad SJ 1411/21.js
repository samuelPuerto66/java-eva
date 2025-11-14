// samuel y jonathan
// VehiculoElectrico.js
class VehiculoElectrico extends Auto {
constructor(Jona, Jona2, Jona3) {
super(Jona, Jona2);
this.autonomiaBateria = Jona3;
}

mostrarInfo() {
return `${super.obtenerDescripcion()},
Autonomía: ${this.autonomiaBateria} km`;
}
}

const tesla = new VehiculoElectrico(
"Tesla", "Model 3", 500
);
let Samu = tesla.mostrarInfo();
console.log(Samu);
