let totalGeral = 0;
let limparCarrinho = document.getElementById("lista-produtos");
limparCarrinho.innerHTML = '';

//Buscar Produto, Valor e Quantidade para incluir em uma lista
function adicionar() {

    
    // 1. Recuperar valores: nome do produto, quantidade
    let produto = document.getElementById("produto").value;
    let quantidade = document.getElementById("quantidade").value;

    // 2. Separar o produto do valor dele
    let nomeProduto = produto.split("-")[0]; //Quero a primeira posiação que é o nome
    let valorUnitario = produto.split('R$')[1]; //Quero a segunda posição que é o valor
    console.log(produto, quantidade,nomeProduto, valorUnitario);

    let preco = quantidade * valorUnitario;
    console.log(preco);


    // 3. Adicionar o produto no carrinho.
    let carrinho = document.getElementById("lista-produtos");
    console.log(carrinho);

    // Concatenar o carrinho para adicionar cada item
    carrinho.innerHTML = carrinho.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${preco}</span>
        </section>`

    // 4. Atualizar o valor total.
    totalGeral = totalGeral + preco;
    let campoTotal = document.getElementById("valor-total");
    campoTotal.textContent = `R$${totalGeral}`;

    document.getElementById("quantidade").value = ''; // Limpa o campo quantidade

}