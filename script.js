// Dados dos 12 Produtos
const produtos = [
    { id: 1, nome: "Smartphone X10", categoria: "smartphones", preco: 1999.90, promo: true, imagem: "https://via.placeholder.com/200?text=Smartphone+X10", desc: "64GB, Tela 6.1" },
    { id: 2, nome: "Smartphone Pro", categoria: "smartphones", preco: 2999.90, promo: false, imagem: "https://via.placeholder.com/200?text=Smartphone+Pro", desc: "128GB, Câmera Tripla" },
    { id: 3, nome: "Smartphone Lite", categoria: "smartphones", preco: 999.90, promo: true, imagem: "https://via.placeholder.com/200?text=Smartphone+Lite", desc: "32GB, Bateria Longa Duração" },
    { id: 4, nome: "Teclado Mecânico", categoria: "perifericos", preco: 250.00, promo: true, imagem: "https://via.placeholder.com/200?text=Teclado+Mecanico", desc: "Switch Blue, RGB" },
    { id: 5, nome: "Mouse Gamer", categoria: "perifericos", preco: 120.00, promo: false, imagem: "https://via.placeholder.com/200?text=Mouse+Gamer", desc: "7200 DPI, 6 Botões" },
    { id: 6, nome: "Monitor 24''", categoria: "perifericos", preco: 850.00, promo: false, imagem: "https://via.placeholder.com/200?text=Monitor+24", desc: "Full HD, 75Hz" },
    { id: 7, nome: "Webcam HD", categoria: "perifericos", preco: 180.00, promo: true, imagem: "https://via.placeholder.com/200?text=Webcam+HD", desc: "1080p com Microfone" },
    { id: 8, nome: "Fone Bluetooth", categoria: "audio", preco: 150.00, promo: false, imagem: "https://via.placeholder.com/200?text=Fone+Bluetooth", desc: "Sem Fio, 20h Bateria" },
    { id: 9, nome: "Headset Gamer", categoria: "audio", preco: 290.00, promo: true, imagem: "https://via.placeholder.com/200?text=Headset+Gamer", desc: "Som Surround 7.1" },
    { id: 10, nome: "Caixa de Som", categoria: "audio", preco: 200.00, promo: false, imagem: "https://via.placeholder.com/200?text=Caixa+de+Som", desc: "À Prova D'água, 10W" },
    { id: 11, nome: "Microfone USB", categoria: "audio", preco: 320.00, promo: false, imagem: "https://via.placeholder.com/200?text=Microfone+USB", desc: "Condensador Profissional" },
    { id: 12, nome: "Earbuds TWS", categoria: "audio", preco: 190.00, promo: true, imagem: "https://via.placeholder.com/200?text=Earbuds+TWS", desc: "Cancelamento de Ruído" }
];

let carrinho = [];

// 1. Renderizar Produtos
function renderizarProdutos(lista) {
    const container = document.getElementById("grid-produtos");
    container.innerHTML = "";

    lista.forEach(p => {
        const article = document.createElement("article");
        article.classList.add("card-produto");
        article.innerHTML = `
            ${p.promo ? '<span class="badge-promo">PROMOÇÃO</span>' : ''}
            <img src="${p.imagem}" alt="${p.nome}">
            <h3>${p.nome}</h3>
            <p>${p.desc}</p>
            <div class="preco">R$ ${p.preco.toFixed(2)}</div>
            <button class="btn-add" onclick="adicionarAoCarrinho(${p.id})">Adicionar ao Carrinho</button>
        `;
        container.appendChild(article);
    });
}

// 2. Funcionalidade: Pesquisa de Produtos
document.getElementById("input-busca").addEventListener("input", (e) => {
    const termo = e.target.value.toLowerCase();
    const filtrados = produtos.filter(p => p.nome.toLowerCase().includes(termo));
    renderizarProdutos(filtrados);
});

// 3. Funcionalidade: Filtro por Categoria
function filtrarCategoria(cat) {
    if (cat === 'todos') {
        renderizarProdutos(produtos);
    } else {
        const filtrados = produtos.filter(p => p.categoria === cat);
        renderizarProdutos(filtrados);
    }
}

// 4. Funcionalidade: Adicionar ao Carrinho
function adicionarAoCarrinho(id) {
    const produto = produtos.find(p => p.id === id);
    carrinho.push(produto);
    atualizarCarrinho();
}

// 5. Funcionalidade: Remover do Carrinho
function removerDoCarrinho(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

// 6. Funcionalidade: Calcular Total e Atualizar Interface
function atualizarCarrinho() {
    const container = document.getElementById("itens-carrinho");
    const totalEl = document.getElementById("valor-total");

    if (carrinho.length === 0) {
        container.innerHTML = "<p>O carrinho está vazio.</p>";
        totalEl.innerText = "0,00";
        return;
    }

    container.innerHTML = "";
    let total = 0;

    carrinho.forEach((item, index) => {
        total += item.preco;
        const div = document.createElement("div");
        div.classList.add("item-carrinho");
        div.innerHTML = `
            <span>${item.nome}</span>
            <span>R$ ${item.preco.toFixed(2)}</span>
            <button class="btn-remover" onclick="removerDoCarrinho(${index})">X</button>
        `;
        container.appendChild(div);
    });

    totalEl.innerText = total.toFixed(2);
}

// Evento de Finalizar Compra
document.getElementById("form-checkout").addEventListener("submit", (e) => {
    e.preventDefault();
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }
    alert("Compra realizada com sucesso!");
    carrinho = [];
    atualizarCarrinho();
    e.target.reset();
});

// Inicialização
renderizarProdutos(produtos);
