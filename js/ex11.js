/*
Ex. 11 — Entrada no show (ex11.js)
A pessoa pode entrar se tiver 18 anos ou mais OU se tiver autorização dos pais (use ||). Teste também com temAutorizacao = false.
*/

let idade = 17;
let temAutorizacao = true;

console.log(`Pode entrar no show? ${idade >= 18 || temAutorizacao}`);

temAutorizacao = false;
console.log(`Pode entrar no show? ${idade >= 18 || temAutorizacao}`);