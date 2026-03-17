/*
questão1

let array = [];

array[0] = "Carlo"
array[1] = "Cereja"
array[2] = "CJ"
console.log("Tamanho do array:", array.length)
console.log("Primeiro elemento:", array[0])
console.log("Ultimo elemento:", array[2])

for (let i = 0; i < array.length; i++){
    console.log(array[i],"- Elemento", i) // lembrasse de colocar esse i!!
} // veja como ele é funcional, o array[i] vai exibir a lista do nome, 
//e somente i vai exibir numeros.

function sisarray(verificador){
    for (let i = 0; i < array.length; i++){
        if (array[i] === verificador){
            return true
        } 
    }
    return false
} // nessa parte você precisa usar o for novamente para confirmar, e organizar a estrututa ante que seja tudo falso.

console.log(sisarray("Carlo"))
console.log(sisarray("Corola"))

3 exercicio:
1)
let caixa = [];
let aluno = prompt("Digite o nome do aluno:");
while(aluno !== "fim"){
    caixa.push(aluno)A
    aluno = prompt("Digite o outro nome do aluno, ou digite fim");
}
console.log("Aluno cadastrado: ", caixa)
console.log(caixa.length, "total de aluno.")
*/

let array = [];
let paciente = prompt("Digite o nome prioritária:");
while(paciente !== "fim"){
    array.push(paciente)
    paciente = prompt("Digite o outro nome ou encerra usando fim:")
}

let nome;

if(paciente !== "sim"){
    paciente = prompt("Existe atendimento prioritário? sim ou não?:");
    paciente = prompt("É idoso?")
    array.unshift(paciente)
}
console.log(array)