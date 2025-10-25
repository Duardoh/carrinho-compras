let totalGeral = 0;
limpar()

//Buscar Produto, Valor e Quantidade para incluir em uma lista
function adicionar() {

    // Recuperar valores: nome do produto, quantidade
    let produto = document.getElementById("produto").value;
    let quantidade = document.getElementById("quantidade").value;

    // Validar se a quantidade está vazia ou se é um número zero ou negativo
    if (!quantidade || quantidade <= 0) {
        alert("Por favor, insira uma quantidade válida.");
        return;
    }

    // Separar o produto do valor dele
    let nomeProduto = produto.split("-")[0]; //Quero a primeira posiação que é o nome
    let valorUnitario = produto.split('R$')[1]; //Quero a segunda posição que é o valor
    console.log(produto, quantidade,nomeProduto, valorUnitario);

    let preco = quantidade * valorUnitario;
    console.log(preco);

    // Adicionar o produto no carrinho.
    let carrinho = document.getElementById("lista-produtos");
    console.log(carrinho);

    // Concatenar o carrinho para adicionar cada item
    carrinho.innerHTML = carrinho.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${preco}</span>
        </section>`

    // Atualizar o valor total
    totalGeral = totalGeral + preco;
    let campoTotal = document.getElementById("valor-total");
    campoTotal.textContent = `R$${totalGeral}`;

    // Limpar o campo quantidade
    document.getElementById("quantidade").value = ''; 
}

function limpar() {
    totalGeral = 0;
    document.getElementById("valor-total").innerHTML = '';
    document.getElementById("lista-produtos").innerHTML = '';
}