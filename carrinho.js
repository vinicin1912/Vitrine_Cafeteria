
// ==========================================
// 1. LOCALIZANDO OS ELEMENTOS DO HTML
// ==========================================

const container = document.getElementById("carrinho-container");
const totalElemento = document.getElementById("total-carrinho");


// ==========================================
// 2. RECUPERANDO O CARRINHO DO NAVEGADOR
// ==========================================

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];


// ==========================================
// 3. FUNÇÃO PARA FORMATAR PREÇOS
// ==========================================

function formatarPreco(valor) {

    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(valor);

}


// ==========================================
// 4. FUNÇÃO PARA SALVAR AS ALTERAÇÕES
// ==========================================

function salvarCarrinho() {

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

    exibirCarrinho();

}


// ==========================================
// 5. FUNÇÃO PRINCIPAL PARA EXIBIR O CARRINHO
// ==========================================

function exibirCarrinho() {

    // Limpando o conteúdo anterior
    container.innerHTML = "";

    // Verificando se o carrinho está vazio
    if (carrinho.length === 0) {

        container.textContent = "Seu carrinho está vazio.";

        totalElemento.textContent = "Total: R$ 0,00";

        return;

    }


    // Percorrendo os produtos do carrinho
    carrinho.forEach((produto) => {

        // Criando o cartão
        const cartao = document.createElement("article");


        // Criando a imagem
        const imagem = document.createElement("img");

        imagem.src = produto.imagem;
        imagem.alt = produto.nome;


        // Criando o nome
        const nome = document.createElement("h3");

        nome.textContent = produto.nome;


        // Criando o preço
        const preco = document.createElement("p");

        preco.textContent = formatarPreco(produto.preco);


        // Criando o subtotal do produto
        const subtotal = document.createElement("p");

        subtotal.textContent = "Subtotal: " +
            formatarPreco(produto.preco * produto.quantidade);


        // ==================================
        // CONTROLE DE QUANTIDADE
        // ==================================

        const controleQuantidade = document.createElement("div");

        controleQuantidade.classList.add("controle-quantidade");


        // Botão diminuir
        const botaoMenos = document.createElement("button");

        botaoMenos.textContent = "-";


        // Exibindo quantidade
        const quantidade = document.createElement("span");

        quantidade.textContent = produto.quantidade;


        // Botão aumentar
        const botaoMais = document.createElement("button");

        botaoMais.textContent = "+";


        // Evento para diminuir quantidade
        botaoMenos.addEventListener("click", () => {

            if (produto.quantidade > 1) {

                produto.quantidade--;

                salvarCarrinho();

            }

        });


        // Evento para aumentar quantidade
        botaoMais.addEventListener("click", () => {

            produto.quantidade++;

            salvarCarrinho();

        });


        // Adicionando os controles
        controleQuantidade.appendChild(botaoMenos);

        controleQuantidade.appendChild(quantidade);

        controleQuantidade.appendChild(botaoMais);


        // ==================================
        // BOTÃO PARA REMOVER PRODUTO
        // ==================================

        const botaoRemover = document.createElement("button");

        botaoRemover.textContent = "Remover";


        botaoRemover.addEventListener("click", () => {

            carrinho = carrinho.filter(
                item => item.id !== produto.id
            );

            salvarCarrinho();

        });


        // ==================================
        // MONTANDO O CARTÃO
        // ==================================

        cartao.appendChild(imagem);

        cartao.appendChild(nome);

        cartao.appendChild(preco);

        cartao.appendChild(controleQuantidade);

        cartao.appendChild(subtotal);

        cartao.appendChild(botaoRemover);


        // Adicionando o cartão ao HTML
        container.appendChild(cartao);

    });


    // ==================================
    // 6. CALCULANDO O TOTAL DA COMPRA
    // ==================================

    const total = carrinho.reduce((soma, produto) => {

        return soma + (produto.preco * produto.quantidade);

    }, 0);


    // Exibindo o total
    totalElemento.textContent = "Total: " + formatarPreco(total);

}


// ==========================================
// 7. EXECUTANDO A FUNÇÃO PRINCIPAL
// ==========================================

exibirCarrinho();
