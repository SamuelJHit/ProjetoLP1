/* Arrays

let frutas = ["Abacaxi", "Laranja", "Maçã", "Limão", "Morango"];
let dias = ["Segunda-feira", "Terça-feira", "Quarta-feira","Quinta-feira","Sexta-feira", "Sabado", "Domingo"];

console.log(frutas[0]); // Abacaxi

let frutas = ["Abacaxi", "Laranja", "Maçã", "Limão", "Morango"]
frutas[0] = "Melancia";
console.log(frutas)
frutas[2] = "Uva";
console.log(frutas)


pede ao usuario 5 nomes do arrays/module no function

let n1 = prompt("Insira o nome:");
let n2 = prompt("Insira o nome:");
let n3 = prompt("Insira o nome:");
let n4 = prompt("Insira o nome:");
let n5 = prompt("Insira o nome:");

function adicionanome(nome,indice){
    nomes[indice] = nome;
}

const nomes = []
for (i=0; i < 5; i++){
    const nome = prompt("~");
    adicionanome(nome,i)
}
console.log(nomes)

1Questões para relembrar os conceitos básicos de array. 
Não deve usar funções prontas como: push, pop… 

let arrays = [""]

arrays[-1] = "Jhon gomes"
arrays[1] = "Jonathan"
arrays[2] = "Jeej"
arrays[3] = "Jávai"
console.log(arrays);
arrays[-1] = "";
arrays[1] = "";
arrays[-1] = "Jorema"
console.log(arrays)
console.log("arrays[1]",arrays[1]);
console.log("arrays[3]",arrays[3]);
console.log("arrays[-1]",arrays[-1]);
console.log(arrays.length);

2Questões para percorrer arrays utilizando o laço FOR. 
Não deve usar funções prontas como: push, pop… 

//1
let arrays = []

arrays[0] = "Jhon gomes"
arrays[1] = "Jonathan"
arrays[2] = "Jeej"
arrays[3] = "Jávai"
console.log(arrays) // 1
//2
for(let i = 0; i < arrays.length; i++){
    console.log(arrays[i])
}
//3
function sisarrays(verificador){
    for(let i = 0; i < arrays.length; i++){
        if(arrays[i] === verificador){
            return true
        }
    }
    return false
}
console.log(sisarrays("Jonathan"))
console.log(sisarrays(13))
//4
let lista = [1, 4, 6, 8, 4, 4, 6, 7];
let contador = 0;
let alvo = 4;

for (let i = 0; i < lista.length; i++){
    if(lista[i] === alvo){
        contador = contador + 1;
    }
}
console.log("O array possui " + contador + " de número:" + alvo)

//5
let numeros = [2, 4, 6, 8, 10]
let todossaopares = true
for(let i = 0; i < numeros.length; i++){
    if(numeros[i] % 2 !== 0){
        todossaopares = false;
        break
    }
}
if(todossaopares){
    console.log("Sim, todos os elementos são pares.")
} else {
    console.log("Não, não todos os elementos são pares.")
}
*/