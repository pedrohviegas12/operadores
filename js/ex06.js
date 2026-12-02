//Ex. 06 — Placar do jogo (ex06.js)
//Cada acerto vale 10 pontos: some com +=. No fim, dê 1 ponto de bônus com ++.

let placar = 0;
placar += 10; // Primeiro acerto
console.log(`Placar após o primeiro acerto: ${placar}`);

placar += 10; // Segundo acerto
console.log(`Placar após o segundo acerto: ${placar}`);

placar++; // Bônus de 1 ponto
console.log(`Placar final com bônus: ${placar}`);