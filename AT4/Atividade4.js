/*
1. Leia um número N e calcule a soma de todos os números de 1 até N.
Entrada: N = 6
Saída esperada: 21

const numero = Number(prompt("TEste:"));
let soma = 0;
let calculo;
for(i = 1; i <= numero; i++){
    soma += 1
    console.log(soma)
}

2. Conte quantos números entre 1 e N são divisíveis por 3
Entrada: N = 10
Saída esperada: 3 (3, 6 e 9)

const numero = Number(prompt("Teste:"))
let soma = 0;
for (i = 1; i <= numero; i++){
    if(i % 3 === 0){
        soma += 1;   
    }
}
console.log(soma)

3. Conte quantos números até N são ao mesmo tempo pares e múltiplos de 5
Entrada: N = 50
Saída esperada: 5 (10, 20, 30, 40, 50)

const numero = Number(prompt("Teste:"))
let soma = 0;
let calculo;
for (i = 1; i <= numero; i++){
    if(i % 2 === 0 && i % 5 === 0){
        soma += 5; 
        console.log(soma)  
    }
}

4. Ler N e contar quantos números entre 1 e N têm final 0
Ex.: 10, 20, 30...
Entrada: N = 55
Saída esperada: 5

let soma = 0;
const N = Number(prompt("Insira o número:"))
for(i = 1; i <= N; i++){
    if(i % 10 === 0){
        soma++
        console.log(soma);
    }
}

5. Um caixa de supermercado deve ler o preço e a quantidade de 3 produtos e 
calcular o valor total da compra.
Entrada:
● Produto 1 → preço: 5, quantidade: 2
● Produto 2 → preço: 3, quantidade: 1
● Produto 3 → preço: 10, quantidade: 1
Saída esperada: Total = 23
*/
let soma = 0;
for(i = 1; i <= 3; i++){
    const produto1 = Number(prompt("Inspira o produto:"));
    const produto2 = Number(prompt("Inspira a quantidade de produto:"));
    soma += produto1 * produto2;
    console.log(soma);
}