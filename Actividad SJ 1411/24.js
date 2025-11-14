// samuel y jonathan
// BaseDeDatosSingleton.js
class BaseDeDatos {
constructor(Jona) {
if (BaseDeDatos.instancia) {
return BaseDeDatos.instancia;
}

this.url = Jona;
this.conectado = true;
BaseDeDatos.instancia = this;
}
}

const db1 = new BaseDeDatos("servidor_prod");
const db2 = new BaseDeDatos("servidor_test");

let Samu = db1.url;
let Samu2 = db2.url;
let Samu3 = (db1 === db2);
console.log("URL db1:", Samu); // "servidor_prod"
console.log("URL db2:", Samu2); // "servidor_prod"
console.log("¿Misma instancia?", Samu3); // true
