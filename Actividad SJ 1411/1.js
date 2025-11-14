// samuel y jonathan
let Jona;
let Samu;

Jona = prompt("Ej1 — Ingresa el primer número:");
Samu = prompt("Ej1 — Ingresa el segundo número:");

Jona = parseInt(Jona);
Samu = parseInt(Samu);

if (Number.isNaN(Jona) || Number.isNaN(Samu)) {
  alert("Entrada inválida.");
} else {
  alert("La suma es: " + (Jona + Samu));
}

