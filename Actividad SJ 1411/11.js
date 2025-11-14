// samuel y jonathan
// ejercicio11.js
let Jona = [
[1, 2, 3],
[4, 5, 6],
[7, 8, 9]
];

function imprimirMatriz(Jona) {
for (let i = 0; i < Jona.length; i++) {
for (let j = 0; j < Jona[i].length; j++) {
let Samu = `[${i}][${j}] = ${Jona[i][j]}`;
console.log(Samu);
}
}
}

imprimirMatriz(Jona);
