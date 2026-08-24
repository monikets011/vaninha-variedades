// 1. Guarda o valor inicial do carrinho em uma variável
let quantidadeCarrinho = 0;

// 2. Busca o elemento do texto do contador no HTML pelo ID
const contadorElemento = document.getElementById('contador-carrinho');

// 3. Seleciona todos os botões de comprar da página
const botoesComprar = document.querySelectorAll('.btn-comprar');

// 4. Para cada botão encontrado, adiciona um ouvinte de clique
botoesComprar.forEach(botão => {
    botão.addEventListener('click', () => {
        quantidadeCarrinho = quantidadeCarrinho + 1;
        contadorElemento.textContent = quantidadeCarrinho;
    });
});