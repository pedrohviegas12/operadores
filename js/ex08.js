/*
Ex. 08 — Texto ou número? (ex08.js)
Mostre três comparações: numero === 7, numero === texto e numero === Number(texto). Explique, em um comentário no código, por que uma delas deu false.
*/

let numero = 7;
let texto = "7";

console.log(`numero === 7: ${numero === 7}`); // true, porque o valor e o tipo são iguais
console.log(`numero === texto: ${numero === texto}`); // false, porque o tipo é diferente (number vs string)
console.log(`numero === Number(texto): ${numero === Number(texto)}`); // true, porque Number(texto) converte a string "7" para o número 7