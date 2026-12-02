// 1- Calcule no Console a média de duas notas: (8 + 6) / 2.

let nota1 = 8;
let nota2 = 6;
let media = 2;

console.log(`A média das suas notas é: ${(nota1 + nota2) / media}`);

// 2- Descubra se 15 é par usando %.

let numero = 15;

if (numero % 2 === 0) {
    console.log(`${numero} é par.`);
} else {
    console.log(`${numero} é ímpar.`);
}

// 3- Crie let saldo = 50;, some 20 com += e mostre o resultado.

let saldo = 50;
saldo += 20;

console.log(`O saldo atualizado é: ${saldo}`);

// 4- Teste 5 === "5" e 5 == "5" e compare (prefira sempre o ===).

console.log(`5 === "5" é: ${5 === "5"}`); // false
console.log(`5 == "5" é: ${5 == "5"}`); // true