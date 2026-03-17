/*
const fila = [];
let mensagem;

const index = fila.indexOf(p) // estou pensando como coloque isso.

function semprioridade(){
    fila.push(p)
    if (opcao === "sp"){
        mensagem = `O paciente ${p} foi adicionado a fila com sucesso. sua posição é ${index}`
    }
    return mensagem
}
console.log(semprioridade(mensagem))

function comprioridade(){
    fila.push(p)
    if (opcao === "cp"){
        mensagem = `O paciente ${p} foi adicionado a fila de
        prioridade com sucesso. Sua posição é ${index}`
    }
    return mensagem
}
console.log(comprioridade(mensagem))

function atendimento(){
    fila.push(p)
    if(opcao === "não"){
        mensagem = `${p} compareça ao consultório`
    }
    return mensagem
}
console.log(atendimento(mensagem))


for (let i = 0; i < p.length; i++){
    let p = prompt("Boa tarde, pode escrever aí:"); // es de escrever.
    const opcao = prompt("qual fila você deseja entrar?")
    if( p === "proximo"){

    }
}
sp
if(opcao === "sp"){
        nome = prompt("Pacientes:");
        for(let i = 0; i < nome.length; i++){
            nome = prompt("Deseja continuar?");
            opcao = prompt("Se quiser parar, digite para")
            if(opcao === "para"){
                console.log("proxima parte.")
                break
            }
        }
        
    } 
    fila.push(nome)// vão começar amazenar o paciente nessa area.
    return{fila , nome}

    cp 
    if (opcao === "cp"){
        for(let i = 0; i < nome.length; i++){
            nome = prompt("Pacientes:");
            if(nome === "para"){
                alert("Proxima parte!")
                console.log("proxima parte.")
            }
        }
    }  
    fila.push(nome)
    return{fila , nome}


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
        let paciente = cparray.shift() // ele vai apagando os nomes ao ponto de não existir paciente.
        console.log(`${paciente} compareça ao consultório.`)
    } else if (array.length > 0){
        let paciente = array.shift()
        console.log(`${paciente} compareça ao consultório.`)
    } else {
        console.log("Não há paciente na fila")
    }
}

function consulta(){
    let nome = prompt("Digite seu nome:") // Ele vai procurar o nome do paciente que existe ou não na fila.
    let posprioridade = cparray.indexOf(nome)
    let posnormal = array.indexOf(nome)

    if(posprioridade !== -1){ 		// Funciona se colocar 0 mas dá resultado negativo e isso é estranho.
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

const carro = {
    nome: "Dodge Charger",
    marca: "L.Art",
    cor: "Black",
    ano: 1969,
    emplcado: false,
    motor: {
        cavalos: 375,
        cilindradas: 7.0
    },
    espaco: "Tem jumento no banco de trás.",
    consumo: 4.8, 
    kmPercorridos: function(){
        return `O ${this.nome} percorre ${this.consumo.capacidadeTanque} KM com um tanque cheio.`;
    }
};

console.log(carro)
console.log(carro.kmPercorridos())


let pacote = []; // array
const nome = prompt("Qual é o nome do produto:")
const valor = Number(prompt("Diga o valor aí para não levar o murro:"))
const validade = prompt("Tá bão ou tá pôdi?:")
const ehvalido = validade === 'sim' ? true : false;


const produto = {
    nome1: nome,
    valor1: valor,
    validade1: ehvalido
};

pacote.push(produto)
let ponto = pacote.length

function pacotaum(produto){
    for(let i = 0; i < 5; i++){
        
    }
    return 
}
console.log(produto)

Revisada:
produto objeto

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


while(true){

    const opcao = Number(prompt(` Olá, você vai organizar os produtos.

    selecione abaixo para começar a organizar.

    1. Adicionar produto
    2. Remover primeiro produto.
    3. Remover o ultimo produto.
    4. Encerrar o sistema.`))

    if(opcao === 1){
        pacote()
    } else if(opcao === 2){
        RemoveObj()
    } else if(opcao === 3){
        UlremoObj()
    } else if(opcao === 4){
        console.log(array)
        console.log("Sistema encerrado")
        break
    } else {
        console.log("Jaaj.")
    }
}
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

function selecionar(){
    for(let i = 0; i < array.length; i++){
        if(array[i] === false){
            array.splice(i,1)
        }
    }
       console.log("Pesquisa apagado com sucesso!") 
}


while(true){

    const opcao = Number(prompt(` Olá, você vai organizar os produtos.

    selecione abaixo para começar a organizar.

    1. Adicionar produto
    2. Remover primeiro produto.
    3. Remover o ultimo produto.
    4. Selencionar o produto vencido.
    5. Encerrar o sistema.`))

    if(opcao === 1){
        pacote()
    } else if(opcao === 2){
        RemoveObj()
    } else if(opcao === 3){
        UlremoObj()
    } else if(opcao === 4){
        selecionar()
    } else if(opcao === 5){
        console.log(array)
        console.log("Sistema encerrado")
        break
    } else {
        console.log("Jaaj.")
    }
}