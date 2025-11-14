// samuel y jonathan
// AutoGetSet.js
class Auto {
constructor(Jona, Jona2) {
this.marca = Jona;
this._velocidad = Jona2;
}

set velocidad(valor) {
if (valor >= 0) {
this._velocidad = valor;
} else {
console.log("Error: Velocidad no puede ser negativa");
}
}

get velocidad() {
return this._velocidad;
}
}

const carro = new Auto("Ford", 80);
let Samu = carro.velocidad;
console.log("Velocidad:", Samu); // Usa getter
carro.velocidad = 120; // Usa setter
carro.velocidad = -50; // Intento fallido, muestra error
