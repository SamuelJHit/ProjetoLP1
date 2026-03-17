/* Primeira part ✅
function perguntas(){
    const per1 = prompt("Telefonou para a vítima?:");
    const per2 = prompt("Esteve no local do crime?:");
    const per3 = prompt("Mora perto da vítima?:");
    const per4 = prompt("Devia para a vítima?:");
    const per5 = prompt("Já trabalhou com a vítima?:");
    return { per1, per2, per3, per4, per5 }
}

// Segunda parte ✅
function sistemaIn(){
    let MDL = perguntas() 

    let count = 0;

    if(MDL === "sim"){
        count += 1
    }
    if (MDL === "sim"){
        count += 1
    }
    if (MDL === "sim"){
        count += 1
    } 
    if (MDL === "sim"){
        count += 1
    }
    if (MDL === "sim"){
        count += 1
    } 
    return count;
}
// Terceora parte ✅
function interrogatorio(){
    let modulo = sistemaIn()
    let ver = "";
    if (modulo === 5){
        ver =  "Classificação: Assassino"
    } else if (modulo === 4 || modulo === 3){
        ver = "Classificação: Cúmplice"
    } else if ( modulo === 2){
        ver = "Classificação: Suspeita"
    } else if ( modulo === 0 || modulo === 1){
        ver = "Classificação: Inocente"
    } else {
        ver = "Erro"
    }
    return ver
}
let ponto = interrogatorio()
console.log(ponto)

Mapa:
function inicial(){
    const user = prompt("Digite o nome:");
    const senha = Number(prompt("Digite a senha"));
    user === "Samuel"
    senha === "123"
    return user, senha
}
function sistemaUser(){
    let modulo = inicial()
    let veridito
    let testador;
    let tu = "Samuel"
    let ts = "123"

    if(modulo === "Samuel"){
        if(testador === "Samuel"){
            veridito = "User está correto."
        } else{
            veridito = "O nome está incorreto"
        }
    }
}

let user = prompt("Digite o nome:");
let senha = Number(prompt("Digite a senha"));


let verificadorUser;
let verificadorSenha;
if (user === "Samuel"){
    verificadorUser = "User correto"
    if (user ==! "Samuel"){
        let tentativaUser = user
        tentativaUser = prompt("User errado, digite novamente:")
        verificadorUser = "Logado com sucesso"
    } else {
        verificadorUser = "User está incorreto"
    }
} else if (senha === "123"){
    verificadorSenha = "Senha correto"
    if (senha ==! "123"){
        let tentativaSenha = senha
        tentativaSenha = Number(prompt("Senha errado, digite novamente:"))
        verificadorSenha = "Logado com sucesso"
    } else {
        verificadorSenha = "Senha está incorreto"
    }
} else {
    verificadorSenha = "Conta bloqueada"
}
console.log(verificadorUser)
console.log(verificadorSenha)

Estudo em casa ✅

function inicial(){
    let user = prompt("Digite seu nome:");
    let senha = Number(prompt("Digite sua senha:"));
    return { user, senha }
}

function sistemaIn(){
    let chamarIn = inicial()
    let mensagem;
    if(chamarIn.user !== "Samuel"){
        chamarIn.user = prompt("O nome está errado, digite novamente:")
    }
    if(chamarIn.senha !== 123){
        chamarIn.senha = prompt("A senha está errado, digite novamente:")
    }

    if(chamarIn.user === "Samuel" && chamarIn.senha === 123){
        mensagem = "Parabens, você logou a conta."
    } else {
        mensagem = "Conta bloqueada."
    }
    return { mensagem }
}
let chamarsis = sistemaIn()
console.log(chamarsis)



function contaVogal(texto){
    let texto;
    let conta = 0;
    for(i=0; i< texto.length; i++){
        if(texto[i]=== 'a' || texto[i]=== 'e' || texto[i] === 'i' || texto[i]=== 'o' || texto[i] === 'u'){
                conta += 1;
            } 
    }
    return conta;
}
;
console.log(contaVogal('Manoel Lero'))


function converteHora(Hora){
    if (Hora >= 1 && Hora <= 12){
        rever = Hora + 'am'
    } else if (Hora >= 13 && Hora <= 23){
        rever = Hora - 12 + 'pm'
    } else {
        rever = '12 pm'
    }
}
let chamarH = converteHora(15, '')
console.log(chamarH)
*/