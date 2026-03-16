/*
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
function saudacao (){
    console.log("Olá, mundo")
    return saudacao
}
console.log(saudacao)
2
function soma(valor1, valor2){
    return valor1 + valor2
}
let resultado = soma(10 , 5)
console.log(resultado)
3

function calcularMedia(valor1, valor2, valor3){
    return (valor1 + valor2 + valor3) / 3
}
let resultado = calcularMedia(8, 8, 7)
console.log(resultado)
4
function converterCelsiusParaFahrenheit(grau){
    return (grau * 9/5) + 32
}
let resultado = converterCelsiusParaFahrenheit(6)
console.log(resultado)
*/
function calcularIMC(peso, altura){
    return peso /(altura * altura)
}
let resultado = calcularIMC(93, 1.83)
console.log(resultado)