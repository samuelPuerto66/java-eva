// samuel y jonathan
// ejercicio14.js
let Jona = [
"Hacer cama",
"Comprar pan",
"Estudiar JS",
"Lavar platos"
];

let Samu = Jona;
console.log("Inicial:", Samu);


Jona.splice(1, 1, "Pasear al perro");

let Samu2 = Jona;
console.log("Final:", Samu2);

