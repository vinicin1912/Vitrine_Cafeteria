
const vitrine = document.getElementById("vitrine");

async function carregarProdutos() {
    try {
        const resposta = await fetch("produtos.json");

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar os produtos.");
        }

        const produtos = await resposta.json();

        // Percorrendo os produtos
        produtos.forEach((produto) => {

            // Criando o cartão
            const cartao = document.createElement("article");

            // Criando a imagem
            const imagem = document.createElement("img");
            imagem.src = produto.imagem;
            imagem.alt = produto.nome;

            // Criando o nome
            const nome = document.createElement("h3");
            nome.textContent = produto.nome;

            // Criando a categoria
            const categoria = document.createElement("p");
            categoria.textContent = produto.categoria;

            // Criando o preço
            const preco = document.createElement("p");
            preco.textContent = new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL"
            }).format(produto.preco);

            // Criando o botão de compra
            const botao = document.createElement("button");
            botao.textContent = "Comprar";

            // Verificando se o produto está em estoque
            if (!produto.emEstoque) {
                cartao.classList.add("esgotado");
                botao.textContent = "Esgotado";
                botao.disabled = true;
            }
            else {

    botao.addEventListener("click", () => {

        // Recuperando o carrinho salvo
        let carrinho = JSON.parse(
            localStorage.getItem("carrinho")
        ) || [];

        // Verificando se o produto já está no carrinho
        let produtoExistente = carrinho.find(
            item => item.id === produto.id
        );

        if (produtoExistente) {

            produtoExistente.quantidade++;

        } else {

            carrinho.push({
                id: produto.id,
                nome: produto.nome,
                preco: produto.preco,
                imagem: produto.imagem,
                quantidade: 1
            });

        }

        // Salvando o carrinho atualizado
        localStorage.setItem(
            "carrinho",
            JSON.stringify(carrinho)
        );

        alert("Produto adicionado ao carrinho!");

    });

}

            // Adicionando os elementos ao cartão
            cartao.appendChild(imagem);
            cartao.appendChild(nome);
            cartao.appendChild(categoria);
            cartao.appendChild(preco);
            cartao.appendChild(botao);

            // Adicionando o cartão à vitrine
            vitrine.appendChild(cartao);
        });

    } catch (erro) {
        console.error("Erro ao carregar os produtos:", erro);

        vitrine.textContent = "Não foi possível carregar os produtos. Tente novamente.";
    }
}

// Executando a função
carregarProdutos();
