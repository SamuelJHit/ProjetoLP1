let livraria = []; // array.

function CL(){ // cadastro livro
    const titulo = prompt("Digite o nome do livro");
    const autor = prompt("Digite o nome do autor:");
    const ano = Number(prompt("Digite a data do lançamento:"));
    const genero = prompt("Digite o gênero do livro:");

    let livro = {
        nomel: titulo,
        autor1: autor,
        lancamento: ano,
        genero1: genero,
    }

    livraria.push(livro)
}

function fa(){ // filtrar por autor

    let nome2 = prompt("Procure livros do autor ae:")
    const arraylivro = livraria.filter(livro => livro.autor1 === nome2);
    console.log(arraylivro)
    
    
}

function launch(){ // filtrar por ano de publicação
    let nome3 = prompt("Procure livros do lançamento ae:")
    const arraylivro1 = livraria.filter(livro => livro.lancamento === nome3);
    console.log(arraylivro1)
    
}
function generoL(){
    //Filtrar por Gênero Literário:
    let nome4 = prompt("Procure o gênero do livro ae:")
    const arraylivro2 = livraria.filter(livro => livro.genero1 === nome4);
    console.log(arraylivro2)
}

while(true){
    const opcao = Number(prompt(`Olá, você vai gerenciar sistema de livros, para cadastrar, filtrar e visualizar sobre informações do livro.
    Selencione opção abaixo:
    1. Cadastrar o livro.
    2. Filtrar por Autor.
    3. Filtrar por Lançamento.
    4. Filtrar por Gênero.
    5. Encerrar o sistema.`))

    if(opcao === 1){
        CL()
        console.log(livraria)
    } else if(opcao === 2){
        fa()
    } else if(opcao === 3){
        launch()
    } else if(opcao === 4){
        generoL()
    } else if(opcao === 5){
        console.log("Sistema encerrado.")
        break
    }
}
