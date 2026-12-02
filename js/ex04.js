/*Ex. 04 — Minutos em horas (ex04.js)
Mostre os minutos em horas e minutos. Dica: o resto (% 60) são os minutos que sobram;
 tire o resto do total e divida por 60 para achar as horas.
*/

let minutos = 135;
let horas = Math.floor(minutos / 60);
let minutosRestantes = minutos % 60;

console.log(`${minutos} minutos equivalem a ${horas} horas e ${minutosRestantes} minutos.`);

// Math.floor arredonda um número para baixo, para o inteiro mais próximo.
// por exemplo ao inves de 2.25 ele arredonda para 2, e ao inves de 2.75 ele arredonda para 2.