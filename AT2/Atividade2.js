/*loops

for (i=1; i<10; i++){
    console.log(i)
}



for (i=10; i>1; i--){
    console.log(i)
}


let impar;
let par;
let mensagem;
for (i = 1; i<=4; i++){
const i = Number(prompt("Inspire o numero:"));
    if(i % 2 === 0){
        par = par++
        mensagem = `${i} é par`
    } else {
        impar = impar++
        mensagem = `${i} é impar`
    }
}
console.log(mensagem)


let mensagem
const acertou = 10
for (user = 1; user<7; user++){
    const user = Number(prompt("Digite numero:"));
    if(user >= acertou){
        mensagem = `${user} distante, tente novamente:`;
    } else if(user <= acertou){
        mensagem = `${user} Quase, tente novamente:`
    } else {
        mensagem = `${user} Você acertou.`
    }
}
console.log(mensagem)
*/
const numero = 10
let resultado;
for (i=0;i<7;i++){
    const tentativa = Number(prompt("Insira um número:"));
    if (tentativa === numero){
        resultado = "Parabens, você acertou!";
        break
    } else if (tentativa > numero){
        resultado = "O número informado é menor!";
    } else {
        resultado = "O número informado é maior!";
    }
}
console.log(resultado);