/*
let senha = prompt("Digite a senha ae:");
let sistema = [];
let caixa = [];
while(senha !== "fim"){
    sistema.push(senha)
    senha = prompt("Digite outra a senha, ou encerre:");
}
let senhaAtendida = prompt("Quantas senhas você quer atender?")
while(senhaAtendida !== "fim"){
    caixa.push(senhaAtendida)
    sistema.shift(senhaAtendida)
    senhaAtendida = prompt("Deseja encerrar?:")
}

console.log("Chamdas: ". caixa)
console.log("Restantes: ", sistema)

let livro = ["Dom Casmuro", "1984","O Hobbit"]


let buscar = prompt("Pesquise o nome do livro:")
while(buscar !== "fim"){
    if(buscar !== 1){
        buscar = prompt("Data:")
        buscar = prompt("Referencia:")
    } else {
        console.log("Esse livro não existe.")
    }
}
console.log("Livro encontrado na posição:", buscar)

function media(){
    let soma = [8 + 9 + 10];
    let quantidade = 3
    let resultado = soma/quantidade
    return {resultado}
}
console.log(media())

revisão:

const fila = ['Pedro, Lucia, Marcos']
const prioridade = prompt("Blablabla:")
const Nome = prompt("...");
if(prioridade === "sim"){
    fila.unshift(Nome);
} else {
    fila.push(Nome)
}
console.log(fila)


let senha = prompt("Digite a senha ae:");
let sistema = parseInt(prompt(""))
const chamada = [];
const Restantes = [];
for(let i = 0; i < senha.length; i++){
    if(i++ <= sistema.){
        chamada.push(senha[i])
    } else {
        Restantes.push(senha[i])
    }
}
console.log(chamada)
console.log(Restantes)

const livros = ["Dom Casmuro", "1984","O Hobbit"]
const  livro = prompt("Pesquise o nome do livro:")
const index = livros.indexOf(livro);
if (index === -1){
    console.log("Livro não encontrado.")
} else {
    console.log('livro encontrado na posição', index)
}
*/

let array = []; //lista do filme

function addfilme(){
    let nome = prompt("Digite o nome do filme:");
    let genero = prompt("Digite o genero do filme:");
    let dispon = prompt("O filme está disponivel?");

    const filme = {
        nomef: nome,
        generof: genero,
        disponf: dispon === "sim" ? true : false
    }
    array.push(filme)
}

function UlRemoveMovie(){
    array.shift()
}

function RemoveMovie(){
    array.pop()
}

function selecionar(){
    for(let i = 0; i < array.length; i++){
        if(array[i].dispon === false){
            array.splice(i,1)
        }
    }
}

function exibir(){
    console.log(array)
}

function encerrar(){
        console.log("Encerrar o programa")
}


while(true){

    const opcao = Number(prompt(` Olá, você vai gerenciar os filmes.

    selecione abaixo para começar a organizar.

    1. Adicionar filme
    2. Remover o último filme da lista.
    3. Exibir todos os filmes cadastrados.
    4. Remover o primeiro filme da lista.
    5. Remover filmes indisponíveis
    6. Encerrar o sistema.`))

    if(opcao === 1){
        addfilme()
    } else if(opcao === 2){
        UlRemoveMovie()
    } else if(opcao === 3){
        exibir()
    } else if(opcao === 4){
        RemoveMovie()
    } else if(opcao === 5){
        selecionar()
    } else if(opcao === 6){
        encerrar()
    } else {

    }
}