/*
operador ternário, usando numero informado, indicar que ele é par ou impar.

const numero = Number(prompt("Digite o número:"));
let verificador;
verificador = (numero % 2 === 0) ? "Par" : "Impar"
console.log(numero); //entrada
console.log(verificador); //saida

bilhete

let bilhete = prompt("Digite tipo de bilhete:");
if(bilhete = "comum"){
    saida = "Bilhete comum: válido para todas as linhas"
} else if(bilhete = "estudante"){
    saida = "Bilhete estudante: desconto aplicado mediante indetificação"
} else {
    saida = "Tipo de bilhete inválido"
}
console.log(bilhete)
console.log(saida)

const bilhete = prompt("Digite tipo de bilhete:")
let resultado;
switch(bilhete){
    case "comum":
        resultado = "Bilhete comum: Válido para todas as linhas."
        break
    case "estudante":
        resultado = "Bilhete estudante: desconto aplicado mediante indetificação"
        break
    default:
        resultado = "Tipo de bilhete inválido"
}
console.log(resultado);

tipo de entrega

const entrada = prompt("Nacionais ou Internacionais:");
const entrega = prompt("Express ou normal?:");
let resultado;
let saida;
if (entrada === "nacionais"){
    if (entrega === "normal"){
        resultado = `${entrega}`
        saida = "Frete: $ 15,00"
    } else if(entrega === "express"){
        resultado = `${entrega}`
        saida = "Frete: $ 30,00"
    } else{
        console.log("Tipo de entrega inválido")
    }
} else if(entrada === "internacionais"){
    if (entrega === "normal"){
        resultado = `${entrega}`;
        saida = "Frete: $ 60,00"
    } else if(entrega === "express"){
        resultado = `${entrega}`
        saida = "Frete: $ 120,00"
    } else{
        console.log("Tipo de entrega inválido")
    }
} else {
    console.log("Destino inválido")
}

console.log(entrada)
console.log(resultado)
console.log(saida)

cafeteria

const entrada = prompt("Deseja café, chá ou suco?");
const unidade = Number(prompt("Quer quanto unidade?:"));
let calculo;
let valor;
let desconto;
if (entrada === "café"){
    if (unidade > 1 && unidade < 3){
        valor = 5.00 //valor
        saida = `Total a pagar: R${valor}`
    } else if(unidade > 4 && unidade < 6){
        valor = 5.00
        desconto = 10/100
        calculo = valor + unidade + desconto
        saida = `total a pagar: R$${calculo}`
    } else if(unidade >= 7){
        valor = 5.00
        desconto = 15/100
        calculo = valor + unidade + desconto
        saida = `total a pagar: R$${calculo}`
    } else {
        console.log("Bebida inválida")
    }
} else if(entrada === "chá"){
    if (unidade > 1 && unidade < 3){
        valor = 3.00 //valor
        saida = `Total a pagar: R${valor}`
    } else if(unidade > 4 && unidade < 6){
        valor = 3.00
        desconto = 10/100
        calculo = valor + unidade + desconto
        saida = `total a pagar: R$${calculo}`
    } else if(unidade >= 7){
        valor = 3.00
        desconto = 15/100
        calculo = valor + unidade + desconto
        saida = `total a pagar: R$${calculo}`
    } else {
        console.log("Bebida inválida")
    }
}
*/