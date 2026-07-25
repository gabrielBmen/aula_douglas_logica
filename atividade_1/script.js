"use strict";
let numeros = [];
for (let i = 0; i < 5; i++) {
    let numero = Number(prompt("Digite um número: "));
    numeros[i] = numero;
}
let soma = 0;
for (let i = 0; i < numeros.length; i++) {
    soma += numeros[i];
}
let media = soma / numeros.length;
console.log("A soma dos numeros digitados é: " + soma + " e a média é: " + media);
alert("A soma dos numeros digitados é: " + soma + " e a média é: " + media);
