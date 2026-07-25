let numeros: number[] = [];

for(let i = 0; i < 5; i++) {
    let numero: number = Number(prompt("Digite um número: "));
    numeros[i] = numero;
}

let soma: number = 0;
for(let i = 0; i < numeros.length; i++) {
    soma += numeros[i]; 
}

let media: number = soma / numeros.length;
console.log("A soma dos numeros digitados é: " + soma + " e a média é: " + media);
alert("A soma dos numeros digitados é: " + soma + " e a média é: " + media);
