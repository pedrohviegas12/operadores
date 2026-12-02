/*
Ex. 09 — Adivinhe o número secreto (ex09.js)
Mostre três respostas: acertou (===), o palpite é maior (>) e o palpite é menor (<). Teste também com palpite = 42 e palpite = 50.
*/

let numeroSecreto = 42;
let palpite = 50;

console.log(`Acertou? ${palpite === numeroSecreto}`);
console.log(`O palpite é maior? ${palpite > numeroSecreto}`);
console.log(`O palpite é menor? ${palpite < numeroSecreto}`);

palpite = 42;

console.log(`Acertou? ${palpite === numeroSecreto}`);
console.log(`O palpite é maior? ${palpite > numeroSecreto}`);
console.log(`O palpite é menor? ${palpite < numeroSecreto}`);