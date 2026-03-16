/* 
Aprender usar o while  //enquanto

let teste = 1;
while(teste <= 5){
    console.log("O valor contado foi até:" + teste)
    teste++
}

1) Crie um programa que imprima os números pares de 1 a 20 
usando um loop while.

let i = 1;
while(i <= 20){  // é tipo, enquanto o i é menor que 20.
    if(i % 2 === 0){
        console.log(i)
    }
    i++;
}
2)Elabore um programa que imprima os números de 10 a 1 em 
ordem decrescente usando um loop while.

let i = 10;
while(i >= 1){
    console.log(i)
    i--
}
3) Crie um programa que exiba a tabuada de um número 
fornecido pelo usuário usando um loop while.

let i = 1;
let soma
const numero = Number(prompt("Inspira o número:"));
while (i <= 10){
    soma = numero * i
    console.log(`A tabuada de ${numero}: ${numero} x ${i} = ${soma}`)
    i++
}
4) Desenvolva um código que solicite ao usuário que insira números
inteiros positivos até que um número negativo seja fornecido. 
Em seguida, exiba a soma dos números positivos inseridos.

let soma = 0;
let numero = Number(prompt("Inspira o número:")); // ao usar let, ele pode usar variavel para repetir, se for const, será fixo
while (numero >= 0){  // 
    soma += numero;
    numero = Number(prompt("Digite outro número:"));
}
console.log(`A soma dos números positivos inseridos é:`+ soma);

5)Faça um script que conte quantas vezes a letra 'a' aparece em 
uma palavra inserida pelo usuário, utilizando um loop while.

let contador = 0;
let i = 0;
let letra = prompt("Escreva a letra:");
while(i < letra.length){
    if(letra[i] === "a" || letra[i] === "A"){
        contador++;
    } 
    i++;
}
console.log(`A letra 'a' aparece ` + contador + ` vezes.`);

6. Crie um código que peça ao usuário para adivinhar um número secreto de 1
a 10. O loop deve continuar até que o usuário acerte o número.

let acertar = 7;
let i = 0;
let numero = Number(prompt("Digite o número de 1 a 10:"));
while(numero !== acertar){
    numero = Number(prompt("Errou!, tente novamente:"));
    i++
}
console.log("Parabéns! você acertou!" + acertar);

7. Desenvolva um programa que calcule a média de uma lista de números
fornecidos pelo usuário. O loop deve ser interrompido se o usuário digitar um
valor negativo.

let soma = 0;
let calcule
let nota = Number(prompt("Digite a nota:"));
while(nota > 0){
    soma += nota
    calcule = soma / 4
    nota = Number(prompt("Digite novamente:"));
}
console.log("As média é:" + calcule);

8. Faça um script que solicite ao usuário que insira uma senha até que ela
corresponda a uma senha predefinida. Use um loop while com a declaração
break.

let senha = "gtav";
let user = prompt("Digite a senha:")
while(user !== senha){
    user = prompt("Errou, digite novamente:");
    break
}
console.log(`Você está logado.`)

9) Desenvolva um código que solicite ao usuário que insira números inteiros
positivos e calcule o produto desses números. O loop deve ser interrompido
se o usuário inserir zero.
*/
let total = 0;
let i = 1;

while(true){
    const preco = Number(prompt(`Digite o produto${i}:`));
    if(preco === 0){
        break
    } else {
        const quantidade = Number(prompt(`Digite a quantidade${i}:`));
        total += preco * quantidade;
        i+= 1;
    }
}
console.log(`R$: ${total}`)