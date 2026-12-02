/*
Ex. 12 — Frete grátis (ex12.js)
O frete é grátis se a compra for de 100 ou mais OU se o cliente for VIP. Guarde a resposta em freteGratis e mostre também se ele vai pagar frete, usando !.
*/

let valorCompra = 80;
let clienteVIP = true;

let freteGratis = valorCompra >= 100 || clienteVIP;

console.log(`Frete grátis? ${freteGratis}`);
console.log(`Vai pagar frete? ${!freteGratis}`);