//Importando a biblioteca
const leia = require('readline-sync')

let nome, distancia

//Entrada de dados:
console.log("Digite o seu nome: ")
nome = leia.question()

console.log("\nDigite a distância percorrida em sua corrida: ")
distancia = leia.questionFloat()

//Saída dos dados:
console.log("\nBom dia, " + nome)
console.log("\nA distância percorrida foi de: " + distancia)