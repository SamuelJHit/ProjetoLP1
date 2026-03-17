/* aprendendo o for
function cadastrado(){

let user = prompt("Digite o nome:");
let senha = Number(prompt("Digite a senha:"));
alert("Está cadastrado!" + user)
return { user , senha }
}

function login(){
let pontoc = cadastrado();
let userlogin;
let senhalogin;
let mensagem = "";

for (let i=0; i < 5; i++){
    userlogin = prompt("Olá, insire o nome de usuario:");
    senhalogin = Number(prompt("Digite a senha:"))
    if(pontoc.user === userlogin && pontoc.senha === senhalogin){
        mensagem = "Login cadastrado!" + userlogin;
        break
    } else {
        alert("Usuário ou senha incorretos. Tentativa " + (i + 1) + " de 5.");
        mensagem = "login incorreto"
    }
}
return {mensagem}
}
console.log(login())

aprendendo arrays

//array.

let arrayCopia = [];
for(let i = 0; i < array.length; i++){
    array[i] = arrayCopia[i]
}
console.log(array, "<= Verifique se um array está vazio.")

Array exercicio.
let array = [];
let arrayC =

array[0] = "jejelo" //Jhon Gomes, Jezefa, Jhonmarso, 
console.log(array, " <= Adicione um elemento ao final de um array.")// só para confirmar.
array[1] = "Jhon Gomes, Jezefa, Jhonmarso"
console.log(array, " <= Adicione três elementos ao array")// só para confirmar.
array[2] = "Jaba"
console.log(array, " <= Adicione um elemento no início de um array.")// só para confirmar.
array[0] = ""
console.log(array, " <= Remova o último elemento de um array.")
array[2] = ""
console.log(array, " <= Remova o primeiro elemento de um array.")
array[2] = "Jabileu"
console.log(array, " <= Substitua um elemento em uma posição específica de um array.")

1 exercicio:
questão1

let array = []
array[1] = "Loja"
array[2] = "Laal"
array[3] = "Lorencho"
console.log(array, " <= total")
console.log(array.length, " <= Exiba o tamanho desse array")
console.log(array[1], " <= Exiba o primeiro elemento desse array")
console.log(array[3], " <= Exiba o último elemento do array")
questão2


let array = [];
array[array.length] = "Sopa";
array[array.length] = "Sorenzo";
array[array.length] = "Soja";
console.log("Tamanho: ", array.length); //Exiba o tamanho desse array
console.log("Primeiro Elemento: ", array[0])
console.log("Ultimo elemento: ", array[2])

array utilizando o for:
for(let i = 0; i < array.length; i++){
    console.log(array[i] + " - Elemento " + i);
}

function procurarArray(itemprocurado){
    for(let i = 0; i < array.length; i++){
        if(array[i] === itemprocurado){
            return true
        }
    }
    return false
}
console.log(procurarArray("Sopa"));
console.log(procurarArray("Sonja"))



let array = [1, 4, 6, 8, 4, 4, 6, 7];
let contador = 0;
let alvo = 4;
for(i = 0; i < array.length; i++){
    if(array[i] === alvo){
        contador = contador + 1
    }
}
console.log("O array possui " + contador + " de número: " + alvo)

let arrays = ["Carlos", "Carro", "Caracas", "Cautela"]
function sisarray (verificador){
    for (let i = 0; i < arrays.length; i++){
        if (arrays[i] === verificador){
            return true
        }
    }
return false
    
}
console.log(sisarray("Corola"))
console.log(sisarray("Carlos"))

let array = [1,4,6,9];
let arrayin = []; // Array invertido.

for (let i = array.length - 1; i >= 0; i--){
    arrayin[arrayin.length] = array[i]
}
console.log(array, " Original")
console.log(arrayin, " Invertido.")

//verifique que existe numero 13
function sisarray(verificador){
    for(let i = 0; i < array.length; i++){
        if (array[i] === verificador){
            return true
        }
    }
    return false
}
console.log(sisarray(4), "4")
console.log(sisarray(13), "13")

Conte o número de ocorrências de um elemento em um array.
a. ex: 4 -> [1, 4, 6, 8, 4, 4, 6, 7] -> O array possui 3 ocorrências do número 4


let arrayA = [1, 4, 6, 8, 4, 4, 6, 7];
let alvo = 4;
let conto = 0;
for (let i = 0; i < arrayA.length; i++){
    if(arrayA[i] === alvo){
        conto = conto + 1
    }
}
console.log("O array possui ", conto, "ocorresncias do número", alvo)

// Pares
let todosaopares = true // caso for iguais, vai identificar como true
let arrayB = [4, 4, 4, 4, 4, 4, 4, 4]
for (let i = 0; i < arrayB.length; i++){
    if(arrayB[i] % 2 !== 0){
        todosaopares = false // caso for diferente, vai mudar.
        break
    }
}
if(todosaopares){
    console.log("Todos os elementos são pares")
} else {
    console.log("Nem todos os elementos são pares")
}


2 exercicio:
let media = [8 + 9 + 10];
console.log(media)

function medarray(){
    for(let i = 0; i < media.len )
    
    let resposta = soma / quantidade
    return { resposta }
}

console.log(medarray())

3 exercicio:

let aluno = prompt("Digite os nomes do alunos:");
let cadastrado = [];
while(aluno !== "fim"){
    cadastrado.push(aluno)
    aluno = prompt("Digite novamente ou encerre:")
}
console.log("Alunos cadastrados:", cadastrado);
console.log(cadastrado.length, "Total alunos.")

let fila = [];
let paciente = prompt("Digite os nomes:")
while(paciente !== "fim"){
    fila.unshift(paciente)
    paciente = prompt("Digite novamente ou encerre")
}
let Atendimento = prompt("Atendimento prioritário?: ") //Atendimento prioritário
let nome = prompt("É idoso?:")
console.log(nome)
console.log("Atendimento prioritário: ",Atendimento)
fila.unshift(nome)
console.log(fila)

let media = [8 + 9 + 10];
console.log(media)

function medarray(){
    let soma = 0;
    for(let i = 0; i < media.length; i++){
        soma += media[i]
    }
    return  soma / media.length;
}

console.log(medarray());

// sistema de jacó:
let posicao = 0;
let array = [];
let nomepaciente = ""
function semprioridade(){
    nomepaciente = prompt("Nome do paciente sem prioridade:");
    array.push(nomepaciente);
    posicao = array.length;
    console.log(`O paciente ${nomepaciente} foi adicionado a fila com sucesso. Sua posição é ${posicao}`);
}

function comprioridade(){
    nomepaciente = prompt("Nome do paciente com prioridade:");
    array.unshift(nomepaciente);
    posicao = 1;
    console.log(`O paciente ${nomepaciente} foi adicionado a fila de prioridade com sucesso. Sua posição é ${posicao}`);
}

function chamapaciente(){
    let proximo = array.shift();
    console.log(`${proximo} compareça ao consultório`);
}

while(true){
    console.log("Olá! Você acaba de entrar no Sistema de Controle de Fila da nossa clínica médica.Aqui, você poderá gerenciar a entrada e chamada dos pacientes de forma eficiente eorganizada.");
    console.log("1. Adicionar paciente sem prioridade na fila");
    console.log("2. Adicionar paciente com prioridade na fila");
    console.log("3. Chamar próximo paciente para atendimento");
    console.log("4. Consultar sua posição na fila");
    console.log("5. Sair do sistema");
    const menu = Number(prompt("Por favor, selecione uma das opções abaixo para prosseguir:"));
    if(menu === 1){
        semprioridade(nomepaciente);
    }else if(menu === 2){
        comprioridade(nomepaciente);
    }else if(menu === 3){
        chamapaciente(nomepaciente);
    }
    console.log(array);
}

//sistema samuel:

let posicao = 0;
let array = []; // sem prioridade.
let cparray = []; // com prioridade;
let nomepaciente = ""
function semprioridade(){
    nomepaciente = prompt("Nome do paciente sem prioridade:");
    array.push(nomepaciente);
    posicao = array.length + cparray.length;
    console.log(`O paciente ${nomepaciente} foi adicionado a fila com sucesso. Sua posição é ${posicao}`);
}

function comprioridade(){
    nomepaciente = prompt("Nome do paciente com prioridade:");
    cparray.push(nomepaciente)
    posicao = cparray.length
    console.log(`O paciente ${nomepaciente} foi adicionado a fila de prioridade com sucesso. Sua posição é ${posicao}`);
}

function chamapaciente(){
    console.log("Fila prioridade:", cparray)
    console.log("Fila normal:", array)

    if(cparray.length > 0){
        let paciente = cparray.shift()
        console.log(`${paciente} compareça ao consultório.`)
    } else if (array.length > 0){
        let paciente = array.shift()
        console.log(`${paciente} compareça ao consultório.`)
    } else {
        console.log("Não há paciente na fila")
    }
}

function consulta(){
    let nome = prompt("Digite seu nome:")
    let posprioridade = cparray.indexOf(nome)
    let posnormal = array.indexOf(nome)

    if(posprioridade !== -1){
        console.log(`Resta o ${posprioridade} para que ${nomepaciente} seja atendido.`)
        alert(`Resta o ${posprioridade} para que ${nomepaciente} seja atendido.`)
    } else if(posnormal !== -1){
        let pessoaNaFrente = cparray.length + array.length
        console.log(`Resta ${pessoaNaFrente} até que o ${nomepaciente} seja atendido.`);
        alert(`Resta ${pessoaNaFrente} até que o ${nomepaciente} seja atendido.`)
    } else {
        console.log("Paciente não está na fila")
    }
}

while(true){
    const menu = Number(prompt(` Olá! Você acaba de entrar no Sistema de Controle de Fila da nossa clínica médica.Aqui, você poderá gerenciar a entrada e chamada dos pacientes de forma eficiente eorganizada.

        1. Adicionar paciente sem prioridade na fila
        2. Adicionar paciente com prioridade na fila
        3. Chamar próximo paciente para atendimento
        4. Consultar sua posição na fila
        5. Sair do sistema
        
        Por favor, selecione uma das opções acima para prosseguir:`));
    if(menu === 1){
        semprioridade();
    }else if(menu === 2){
        comprioridade();
    }else if(menu === 3){
        chamapaciente();
    } else if(menu == 4){
        consulta();
    } else if(menu === 5){
        console.log("Menu encerrado");
        break
    } else {
        console.log("Menu inválido.")
    }
}

/* Que o original seja igual ao invertido, talvez é oque eu entendi.
let letra = prompt("Digite a letra ou nome:");
let letrainvertida = letra.replace(/\s/g," ");
let i;

for( i = letra.length - 1; i >= 0; i--){
    if(letra === letrainvertida){
        console.log("É um palíndromos sei la oque.");
    } else {
        console.log("Errado.")
    }
}

Revisada:
const palavra = ~~~
let palavrainverter = '';

for(i = palavra.lengh-1; i >= 0; i--){
    if(palavra[1]!== " "){
        palavrainverter += palavra[i]
    }
}
if(palavra.replace(/\s/g,'') === palavra){
    ~~~
} else{
    ~~~
}

Produto objeto
*/

let array = []; //inventario.

function pacote(){
    let nome = prompt("Digite o nome do produto:");
    let valor = Number(prompt("Digite o valor do produto:"));
    let valid = prompt("O produto é bão ou podre?");

    const produto1 = {
        nomep: nome,
        valorp: valor,
        validp: valid === "sim" ? true : false
    }
    console.log("Produto selencionado com sucesso.")
    console.log(produto1)
    array.push(produto1)
}

function RemoveObj(){
    array.pop()
}

function UlremoObj(){
    array.shift()
}
// tente transferancia:
function SRemove(){
    let encontrado = false
    for(let i = 0; i < array.length; i++){
        if(array[i].validp === false){
            array.splice(i,1)
            alert("Produto Removido com sucesso")
            encontrado = true
            break
        }
        if(encontrado === false){
            alert("Produto não encontrado")
        }
    }   
}

function exibir(){
    console.log("Inventario:")
    console.log(array)
}

while(true){

    const opcao = Number(prompt(` Olá, você vai organizar os produtos.

    selecione abaixo para começar a organizar.

    1. Adicionar produto
    2. Remover primeiro produto.
    3. Remover o ultimo produto.
    4. Selencionar o produto vencido.
    5. Exibir console/tabela
    6. Encerrar o sistema.`))

    if(opcao === 1){
        pacote()
    } else if(opcao === 2){
        RemoveObj()
    } else if(opcao === 3){
        UlremoObj()
    } else if(opcao === 4){
        SRemove()
    } else if(opcao === 5){
        exibir()
    } else if(opcao === 6){
        console.log("Sistema encerrado")
        break
    } else {
        console.log("Jaaj.")
    }
}