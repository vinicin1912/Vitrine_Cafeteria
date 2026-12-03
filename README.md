# DEMANDA DA ATIVIDADE: 
Atividade Prática: Vitrine de E-commerce com JSON e Manipulação do DOM
1. Contextualização
No desenvolvimento web moderno, as lojas virtuais não possuem milhares de páginas HTML escritas manualmente para cada produto. Em vez disso, existe uma separação clara entre estrutura, dados e comportamento:

Dados (JSON): O catálogo de produtos vem de uma fonte externa (como uma API ou um arquivo .json), estruturado em formato de lista de objetos com propriedades padronizadas (nome, preço, estoque, imagem).
Estrutura (HTML + CSS): A página inicial contém apenas o esqueleto visual — o cabeçalho, o rodapé e uma área vazia destinada a receber a vitrine.
Comportamento (JavaScript + DOM): Ao carregar a página, o navegador lê os dados em JSON e usa o DOM (Document Object Model) para construir, em tempo real, os cartões (cards) de cada produto na memória e exibi-los na tela.
Nesta atividade, você assumirá o papel de desenvolvedor(a) front-end responsável por construir a vitrine interativa de uma loja virtual do zero, conectando um catálogo de produtos em JSON a uma interface estilizada.

2. Conhecimentos Necessários (Guia Conceitual)
Antes de iniciar a codificação, revise os quatro pilares técnicos que sustentam esta entrega:

A. Estrutura de Dados em JSON
O JSON (JavaScript Object Notation) é um formato leve de troca de dados baseado em pares de "chave": valor. Para representar um catálogo, utiliza-se um Array ([ ]) contendo vários Objetos ({ }).

Regras de sintaxe: Todas as chaves e valores de texto (strings) devem estar entre aspas duplas (" "); números e booleanos (true/false) não usam aspas; não deve haver vírgula sobrando após o último item de um objeto ou array.
B. Leitura Assíncrona com fetch() e async/await
Como a leitura de um arquivo externo leva alguns milissegundos, o JavaScript trabalha de forma assíncrona para não travar a tela do usuário:

fetch(caminho): Faz a requisição do arquivo produtos.json e retorna uma Promise (promessa de resposta).
.json(): Converte o texto bruto recebido da requisição em um array real manipulável pelo JavaScript.
Servidor Local (CORS): Por segurança, os navegadores bloqueiam o fetch() quando o arquivo HTML é aberto diretamente pelo gerenciador de arquivos (file://). É obrigatório rodar o projeto através de um servidor local (como a extensão Live Server no VS Code).
C. Manipulação Dinâmica do DOM
O DOM é a representação em árvore dos elementos HTML na memória do navegador. Para criar elementos dinamicamente sem escrevê-los no arquivo .html:

Selecionar o container pai: Localizar a tag vazia onde os produtos entrarão (document.getElementById ou document.querySelector).
Percorrer a lista: Utilizar o método .forEach() do array de produtos para executar uma rotina para cada item.
Criar e preencher nós: Criar um elemento na memória (document.createElement), adicionar classes CSS (classList.add), injetar a estrutura interna (innerHTML com Template Literals ` `) e anexá-lo à página (appendChild).
D. Formatação de Moeda com Intl.NumberFormat
Em bancos de dados e arquivos JSON, preços são armazenados como números decimais puros (289.9). Para exibi-los corretamente no padrão brasileiro (R$ 289,90), utiliza-se a API nativa Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).

3. Requisitos da Atividade
Você deverá criar um projeto composto por três arquivos na mesma pasta: index.html, style.css e script.js, além do arquivo de dados produtos.json.

Etapa 1: Criação do Catálogo (produtos.json)
Escolha um nicho comercial de sua preferência (ex: loja de periféricos, cafeteria artesanal, livraria geek, vestuário, artigos esportivos) e crie um arquivo produtos.json contendo no mínimo 8 produtos. Cada objeto deve possuir exatamente as seguintes propriedades:

id: número identificador único;
nome: título do produto;
categoria: setor ou tipo do produto;
preco: valor numérico decimal (ex: 149.90);
emEstoque: valor booleano (true ou false);
imagem: caminho para uma imagem local ou URL válida.
Etapa 2: Estrutura e Estilização (index.html e style.css)
HTML Semântico: Estruture a página com <header> (nome da loja e barra de controles), <main> (container vazio que receberá a vitrine) e <footer>. Não escreva nenhum card de produto diretamente no HTML.
Layout Responsivo: Utilize CSS Grid ou Flexbox para organizar os cards em colunas alinhadas que se adaptem a diferentes tamanhos de tela, garantindo boa hierarquia visual (imagem proporcional, destaque para o preço, espaçamento interno e arredondamento de bordas).
Etapa 3: Consumo e Renderização (script.js)
Carregue o arquivo produtos.json utilizando fetch() com tratamento de erro (try/catch), exibindo uma mensagem amigável na tela caso o arquivo falhe ao carregar.
Renderize todos os produtos dinamicamente dentro do <main>, formatando os preços para Real (R$).
Regra de Negócio (Estoque): Produtos com "emEstoque": false devem receber um tratamento visual diferenciado (ex: opacidade reduzida, etiqueta de "Esgotado" e botão de compra desabilitado via atributo disabled).
4. Desafios Complementares (Bônus)
Após concluir o fluxo principal, implemente pelo menos uma das funcionalidades abaixo manipulando o array carregado e o DOM:


Filtro por Categoria: Adicione botões no topo da página que utilizem o método .filter() para exibir apenas os produtos da categoria selecionada (além da opção "Todos").


Busca em Tempo Real: Adicione um campo de pesquisa (<input type="search">) que filtre os produtos pelo nome conforme o usuário digita (evento input).


Contador de Carrinho: Crie um indicador numérico no cabeçalho que seja incrementado toda vez que o usuário clicar no botão de compra de um produto disponível.

SITUAÇÃO DE APRENDIZAGEM
Desenvolvimento de uma Landing Page para divulgação de evento

Desafio
Uma organização está preparando um evento e precisa de uma página web para divulgá-lo e captar contatos de
pessoas interessadas. Você deverá desenvolver uma Landing Page responsiva, utilizando HTML, CSS e
JavaScript, com identidade visual própria e elementos inspirados no conceito de Glassmorphism.
O que a página deve apresentar
● Apresentação: nome do evento, slogan, descrição breve, data, local e botão para realizar o cadastro.
● Sobre o evento: objetivo, público-alvo e principais atrativos.
● Programação ou atrações: pelo menos três atividades, palestras, apresentações ou atrações.
● Cadastro para notificações: formulário com nome e e-mail.
Funcionalidades obrigatórias
● Verificar se os campos do formulário foram preenchidos.
● Validar o formato do endereço de e-mail.
● Impedir o cadastro repetido do mesmo e-mail.
● Armazenar os inscritos em formato JSON, utilizando o armazenamento local do navegador (localStorage).
● Exibir uma mensagem de confirmação após o cadastro.
Requisitos visuais e técnicos
Utilize HTML5 para estruturar o conteúdo, CSS3 para criar o layout e os efeitos visuais (transparência, desfoque,
bordas e sombras) e JavaScript para validar o formulário e gerenciar os dados. A página deverá se adaptar a
diferentes tamanhos de tela e utilizar imagens relacionadas ao tema escolhido.
Tema
O tema do evento é livre. Exemplos: tecnologia, games, música, cultura geek, inovação, inteligência artificial ou
desenvolvimento de software. Escolha um tema e crie uma identidade visual coerente com a proposta.
Entrega
Entregue um arquivo .zip contendo o projeto completo, incluindo o arquivo HTML, as folhas de estilo CSS, os
scripts JavaScript e as imagens utilizadas. A página deverá abrir no navegador e permitir testar o cadastro de
e-mails.

Observação: nesta atividade, o cadastro será uma simulação local. Os dados ficam salvos no navegador utilizado e não são
enviados para um servidor nem geram notificações reais por e-mail.

# StarDucks Coffee — Vitrine de Produtos

Projeto desenvolvido como atividade prática do curso técnico **SENAI 4.0**. A aplicação apresenta uma página para uma cafeteria, uma vitrine de produtos dinâmica e um carrinho de compras armazenado no navegador.

## Objetivo do projeto

O objetivo foi aplicar os fundamentos de desenvolvimento web com HTML, CSS e JavaScript, criando uma interface organizada e responsiva. O projeto também demonstra como consumir dados em formato JSON, manipular elementos com JavaScript e utilizar o `localStorage` para manter os itens do carrinho.

## Funcionalidades

- Página inicial com banner e apresentação da cafeteria.
- Navegação entre início, produtos e carrinho.
- Vitrine criada dinamicamente a partir de `produtos.json`.
- Exibição de nome, categoria, preço e imagem de cada produto.
- Bloqueio visual e funcional de produtos sem estoque.
- Inclusão de produtos no carrinho.
- Aumento e diminuição da quantidade.
- Remoção de produtos.
- Cálculo automático dos subtotais e do total da compra.
- Persistência do carrinho por meio do `localStorage`.
- Layout adaptado para telas menores.

## Tecnologias utilizadas

- **HTML5:** estrutura das páginas e elementos da interface.
- **CSS3:** identidade visual, grid responsivo e adaptação para dispositivos móveis.
- **JavaScript:** consumo do JSON, criação da vitrine e controle do carrinho.
- **JSON:** armazenamento dos dados dos produtos.
- **LocalStorage:** armazenamento local dos produtos selecionados pelo usuário.

## Estrutura do projeto

```text
Vitrine_Cafeteria-main/
├── index.html          # Página inicial
├── produtos.html       # Página da vitrine
├── carrinho.html       # Página do carrinho
├── style.css           # Estilos de todas as páginas
├── script.js           # Carregamento da vitrine e adição ao carrinho
├── carrinho.js         # Controle de quantidade, remoção e total
├── produtos.json       # Lista de produtos exibidos na vitrine
├── cafeteria.json      # Arquivo auxiliar com os dados da cafeteria
├── img/
│   └── logo.jpg        # Logotipo usado nas páginas
└── README.md           # Documentação do projeto
```

## Como foi feito

### 1. Estrutura das páginas

As páginas foram construídas com HTML semântico. O arquivo `index.html` apresenta o cabeçalho, navegação, banner, seção institucional e vitrine. O arquivo `produtos.html` contém a área onde os produtos são inseridos pelo JavaScript. O arquivo `carrinho.html` contém o local dos itens e o resumo da compra.

### 2. Estilização

O arquivo `style.css` define a identidade visual da cafeteria: cores verde, marrom e bege, tipografia, espaçamento e componentes. O recurso **CSS Grid** organiza a vitrine em colunas responsivas. Também foram criados estilos específicos para cartões de produtos, controles de quantidade, botões e carrinho em telas menores.

### 3. Carregamento dos produtos

O JavaScript utiliza `fetch()` para ler os dados do arquivo `produtos.json`. Depois, percorre a lista de produtos e cria os elementos da vitrine dinamicamente com `createElement()`, `appendChild()` e `textContent`.

Os preços são exibidos no formato monetário brasileiro com `Intl.NumberFormat`. Produtos marcados com `emEstoque: false` recebem a classe `esgotado` e têm o botão desabilitado.

### 4. Adição ao carrinho

Ao clicar em **Comprar**, o sistema:

1. Recupera o carrinho salvo no `localStorage`, ou cria uma lista vazia.
2. Verifica se o produto já existe no carrinho.
3. Aumenta a quantidade quando o produto já foi escolhido.
4. Adiciona um novo item caso ele ainda não esteja no carrinho.
5. Salva a lista atualizada no navegador.

### 5. Controle do carrinho

O arquivo `carrinho.js` recupera os dados salvos e cria cada item na página. Os botões permitem diminuir ou aumentar a quantidade e remover o produto. Após cada alteração, o carrinho é salvo novamente no `localStorage` e a página é atualizada.

O total é calculado multiplicando o preço pela quantidade de cada item e somando os resultados.

## Como executar o projeto

### Opção 1: Live Server no VS Code

1. Instale a extensão **Live Server** no VS Code.
2. Abra a pasta do projeto no VS Code.
3. Clique com o botão direito sobre `index.html`.
4. Selecione **Open with Live Server**.

Também é possível utilizar a opção **Go Live** na barra inferior do VS Code.

### Opção 2: Servidor local pelo terminal

Com Python instalado, execute na pasta do projeto:

```powershell
python -m http.server 5500
```

Depois, acesse:

```text
http://localhost:5500
```

> O uso de um servidor local é necessário para que o `fetch()` consiga ler o arquivo `produtos.json`. Abrir o HTML diretamente pelo endereço `file://` pode impedir o carregamento dos dados em alguns navegadores.

## Como usar

1. Acesse a página inicial.
2. Clique em **Conheça nossos produtos** ou use o menu **Produtos**.
3. Clique em **Comprar** nos produtos disponíveis.
4. Acesse o menu **Carrinho** para visualizar os itens.
5. Use os botões `+` e `-` para ajustar as quantidades.
6. Clique em **Remover** para excluir um produto.
7. Confira o subtotal de cada item e o total da compra no resumo.

Para limpar o carrinho durante os testes, abra o DevTools do navegador, selecione a aba **Application**, localize **Local Storage**, selecione o endereço do projeto e remova a chave `carrinho`. O carrinho também pode ser limpo executando este comando no console:

```javascript
localStorage.removeItem("carrinho");
```

Em seguida, atualize a página do carrinho.

## Possíveis melhorias

- Implementar filtros por categoria e busca por nome.
- Implementar ordenação por preço e nome.
- Permitir remover o carrinho inteiro.
- Validar estoque ao alterar quantidades.
- Adicionar cadastro, pagamento e integração com uma API.
- Criar testes para validar as principais funções.

## Autor

Projeto desenvolvido para a atividade prática do **SENAI 4.0**.
