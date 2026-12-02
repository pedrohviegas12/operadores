/*
Ex. 13 (ex13.js)
Mostre todas as contas (+ - * / %) e todas as comparações (=== !== > < >= <=) entre a e b. Bônus: mostre true se os dois números forem pares.
*/

let a = 10;
let b = 4;

console.log(`${a} + ${b} = ${a + b}`);

console.log(`${a} - ${b} = ${a - b}`);

console.log(`${a} * ${b} = ${a * b}`);

console.log(`${a} / ${b} = ${a / b}`);

console.log(`${a} % ${b} = ${a % b}`);

console.log(`${a} === ${b}? ${a === b}`);

console.log(`${a} !== ${b}? ${a !== b}`);

console.log(`${a} > ${b}? ${a > b}`);

console.log(`${a} < ${b}? ${a < b}`);

console.log(`${a} >= ${b}? ${a >= b}`);

console.log(`${a} <= ${b}? ${a <= b}`);

console.log(`Os dois são pares? ${a % 2 === 0 && b % 2 === 0}`);