/*
let media = 0;
let teste = 0;
while(true){
    const idade = Number(prompt("Insira o número inteiro:"));
    if(idade <= 0){
        break
    } 
    media += idade;
    teste += 1;
}
console.log(media/teste);


let n = 10;
let user = Number(prompt("Digite o número:"));
while(user <= n){
    console.log(n)
    n--
}



let tipo = 0;
let contador = 0;
while(tipo >= 0){
    const teste1 = Number(prompt("Digite o numero do comprimento: "));
    const teste2 = Number(prompt("Digite o numero do comprimento: "));
    const teste3 = Number(prompt("Digite o numero do comprimento: "));
    if (teste1 === teste2 && teste1 === teste3){
        tipo = "Equilátero";
    } else if (teste1 === teste2 || teste1 === teste3 || teste2 === teste3) {
        tipo = "Isósceles";
    } else {
        tipo = "Escaleno";
        break
    }
    contador += tipo
}
console.log(tipo);

let soma = 0;
let numero = Number(prompt("Digite o número:"));
while(true){
    if(numero >= 0){
        numero = Number(prompt("Digite o número:"));
        soma += numero
    } else {
        break
    }
}
console.log("Soma dos pares:" + soma)

2026


let user = "";
let senha = "";
function cadastroUsuario(){
    const usercadadastro = prompt("...");
    const senhacadastro = prompt("...");
    const confrimasenhacadastro = prompt("...");
    if (senhacadastro === confrimasenhacadastro){
        user = usercadadastro
        senha = senhacadastro
        console.log("...");
        return true
    } else {
        console.log("...");
        return false
    }
}

function login(){
    let userlogin = prompt("...");
    let senhalogin = prompt("...");
    if(userlogin === user && senhalogin){
        console.log("...")
        return true
    } else {
        console.log("...")
        return false
    }
}

const sucessocadastro = cadastroUsuario();
if (sucessocadastro){
    for (i=5; i > 0; i--){
        const sucessologin = login();
        if(sucessologin){
            console.log("Bem vindo");
            break
        } else {
            if(i===1){
                console.log("Numero inválido")
            } else {
                console.log("...")
            }
        }
    }
}
*/