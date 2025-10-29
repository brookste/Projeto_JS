//Importando a biblioteca
const leia = require('readline-sync')

//Variáveis
let celsius, fahrenheit

//Entrada de dados:
celsius = leia.questionFloat("Insira a temperatura em celsius: ")

//Processamento
fahrenheit = celsius * 1.8 + 32

//Saída de dados
console.log("A temperatura em fahrenheit é: " + fahrenheit)
console.log("A temperatura em fahrenheit é: %f", fahrenheit )