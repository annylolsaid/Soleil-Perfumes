    const botoesCarrinho = document.querySelectorAll('.botao-carrinho');


    botoesCarrinho.forEach(function(botao) {
        botao.addEventListener('click', function () {
            if (botao.textContent ==='Adicionar ao carrinho') {
                botao.textContent = 'Retirar do carrinho';
            } else {
                botao.textContent = 'Adicionar ao carrinho';
            }
        });
    });