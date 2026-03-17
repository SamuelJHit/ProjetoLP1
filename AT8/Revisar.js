/*
1 - Um programa em JavaScript que realize um interrogatório, fazendo cinco perguntas a
uma pessoa(usuário) sobre um crime. Com base nas respostas dadas, exiba a classificação
do interrogado no console do navegador.
Perguntas:
● "Telefonou para a vítima?"
● "Esteve no local do crime?"
● "Mora perto da vítima?"
● "Devia para a vítima?"
● "Já trabalhou com a vítima?"

Neste exemplo, o programa deve analisar as respostas dadas para cada pergunta e
determinar a classificação do interrogado com base nas seguintes regras:
● 5 respostas "Sim" - Classificação: Assassino
● 3 ou 4 respostas "Sim" - Classificação: Cúmplice
● 2 respostas "Sim" - Classificação: Suspeita
● 0 ou 1 resposta "Sim" - Classificação: Inocente
O resultado da classificação será exibido no console do navegador.


const pergunta = prompt("Telefonou para a vítima?:");
const pergunta2 = prompt("Esteve no local do crime?:");
const pergunta3 = prompt("Mora perto da vítima?:");
const pergunta4 = prompt("Devia para a vítima?:");
const pergunta5 = prompt("Já trabalhou com a vítima?:");
let count = 0;
let resul;
let ver;
let soma;
if(pergunta === "sim"){
    count += 1
}
if (pergunta2 === "sim"){
    count += 1

}
if (pergunta3 === "sim"){
    count += 1

} 
if (pergunta4 === "sim"){
    count += 1

if (pergunta5 === "sim"){
    count += 1
} else {
    console.log("Erro")
}
console.log("Todas as respostas são sim", count);

if (count === 5){
    ver =  "Classificação: Assassino"
} else if (count === 4 || count === 3){
    ver = "Classificação: Cúmplice"
} else if ( count === 2){
    ver = "Classificação: Suspeita"
} else if ( count === 0 || count === 1){
    ver = "Classificação: Inocente"
} else {
    ver = "Erro"
}
console.log(ver);


let palavra = prompt("Digite aí:")
let countA = 0;
let index = 0;
while (index < palavra.length){
    if (palavra[index] === 'a') countA += 1;
    index++
}
console.log(countA);

1 - Escreva uma função em JavaScript chamada saudacao que exibe "Olá, mundo!"
quando invocada.
2 - Crie uma função chamada soma que aceite dois parâmetros e retorne a soma
desses números.
3 - Crie uma função chamada calcularMedia que recebe três notas como parâmetros
e retorna a média.
4 - Crie uma função converterCelsiusParaFahrenheit que recebe uma temperatura
em Celsius e retorna o equivalente em Fahrenheit.
5 - Implemente a função calcularIMC que recebe o peso e a altura de uma pessoa e
retorna o Índice de Massa Corporal.

1
function Saudacao(){
    return "Olá, mundo"
}
let resultado = Saudacao()
console.log(resultado)

2
function soma(valor1, valor2){
    return valor1 + valor2
}
let calculo = soma(8, 8)
console.log(calculo)

function calcularMedia( altura , peso){
    
    return peso / altura * 2
}
let calculo = calcularMedia(1.78 , 92)
console.log(calculo)


const pergunta = prompt("Telefonou para a vítima?:");
const pergunta2 = prompt("Esteve no local do crime?:");
const pergunta3 = prompt("Mora perto da vítima?:");
const pergunta4 = prompt("Devia para a vítima?:");
const pergunta5 = prompt("Já trabalhou com a vítima?:");

let resul;

let soma;

function interrogatório(){
    let count = 0;

    if(pergunta === "sim"){
        count += 1
    }
    if (pergunta2 === "sim"){
        count += 1
    }
    if (pergunta3 === "sim"){
        count += 1
    } 
    if (pergunta4 === "sim"){
        count += 1
    }
    if (pergunta5 === "sim"){
        count += 1
    } else {
        console.log("Erro")
    } 
    return count;
}

let ponto = interrogatório()
let ver = "";

if (ponto === 5){
    ver =  "Classificação: Assassino"
} else if (ponto === 4 || ponto === 3){
    ver = "Classificação: Cúmplice"
} else if ( ponto === 2){
    ver = "Classificação: Suspeita"
} else if ( ponto === 0 || ponto === 1){
    ver = "Classificação: Inocente"
} else {
    ver = "Erro"
}
console.log(ver);

Crie uma função converterCelsiusParaFahrenheit que recebe uma temperatura
em Celsius e retorna o equivalente em Fahrenheit.


function converterCelsiusParaFahrenheit(grau){
    return (grau * 9/5) + 32
}
let resultado = converterCelsiusParaFahrenheit(6)
console.log(resultado)

function calcularIMC(peso, altura){
    return peso /(altura * altura)
}
 
console.log(calcularIMC(92, 1.83))
*/

