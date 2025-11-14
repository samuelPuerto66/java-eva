// samuel y jonathan
// AutoEstatico.js
class Auto {
constructor(Jona, Jona2) {
this.marca = Jona;
this.modelo = Jona2;
}

static informacionGeneral() {
return "Clase base para gestión de vehículos";
}
}


let Samu = Auto.informacionGeneral();
console.log(Samu);


const carro = new Auto("Ford", "Focus");

