renderNav("../");

const produtos = [
    { id: "P001", nome: "Figurinha Neymar",       descricao: "Figurinha rara do Neymar.",              preco: 5.00,  imagem: "../assets/figurinha.jpg" },
    { id: "P002", nome: "Carta O Grande Hacker",  descricao: "Carta colecionável O Grande Hacker.",    preco: 10.00, imagem: "../assets/carta.jpg" },
    { id: "P003", nome: "Figurinha Bill",          descricao: "Figurinha do Bill.",                     preco: 6.00,  imagem: "../assets/bill.jpg" },
    { id: "P004", nome: "Carta Abner",             descricao: "Carta colecionável Abner.",              preco: 12.00, imagem: "../assets/abner.jpg" },
    { id: "P005", nome: "Figurinha Paquetá",       descricao: "Figurinha do Paquetá.",                  preco: 7.00,  imagem: "../assets/paqueta.jpg" },
    { id: "P006", nome: "Carta Rainha",            descricao: "Carta brilhante Rainha Elizabeth.",      preco: 14.00, imagem: "../assets/rainha.jpg" },
    { id: "P007", nome: "Figurinha Messi",         descricao: "Figurinha lendária do Messi Careca.",   preco: 8.00,  imagem: "../assets/messi.jpg" },
    { id: "P008", nome: "Brutal",                  descricao: "Pacote especial UltraBrutal.",           preco: 18.00, imagem: "../assets/brutal.jpg" },
    { id: "P009", nome: "Carta Pode Não",          descricao: "Carta prateada Pode Não.",               preco: 16.00, imagem: "../assets/podenao.webp" },
    { id: "P010", nome: "Figurinha Gato",          descricao: "Figurinha edição limitada Gato lambusado.", preco: 9.00, imagem: "../assets/gato.jpg" }
];

let carrinho = [];

// Monta grid de produtos
const grid = document.getElementById("gridProdutos");
produtos.forEach(prod => {
    const item = document.createElement("div");
    item.className = "item";
    item.innerHTML = `
        <img src="${prod.imagem}" alt="${prod.nome}">
        <h3>${prod.nome}</h3>
        <p>${prod.descricao}</p>
        <span>R$ ${prod.preco.toFixed(2)}</span><br>
        <button onclick="adicionarCarrinho('${prod.id}')">Adicionar</button>
    `;
    grid.appendChild(item);
});

function adicionarCarrinho(id) {
    carrinho.push(produtos.find(p => p.id === id));
    atualizarCarrinho();
}

function removerCarrinho(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const itensDiv = document.getElementById("itensCarrinho");
    itensDiv.innerHTML = "";
    let total = 0;

    // Agrupa por id para mostrar quantidade
    const grupos = {};
    carrinho.forEach((p, i) => {
        if (!grupos[p.id]) grupos[p.id] = { prod: p, indices: [] };
        grupos[p.id].indices.push(i);
    });

    Object.values(grupos).forEach(({ prod, indices }) => {
        const qtd = indices.length;
        total += prod.preco * qtd;
        const el = document.createElement("p");
        el.textContent = `${prod.nome} x${qtd} — R$ ${(prod.preco * qtd).toFixed(2)} `;
        const btn = document.createElement("button");
        btn.textContent = "Remover";
        btn.onclick = () => removerCarrinho(indices[indices.length - 1]);
        el.appendChild(btn);
        itensDiv.appendChild(el);
    });

    document.getElementById("totalCarrinho").textContent = total.toFixed(2);
}

document.getElementById("btnFinalizar").addEventListener("click", () => {
    const usuarioLogado = localStorage.getItem("usuarioLogado");
    const msg = document.getElementById("mensagemCompra");

    if (!usuarioLogado) {
        msg.textContent = "Você precisa estar logado para finalizar a compra.";
        return;
    }
    if (carrinho.length === 0) {
        msg.textContent = "Seu carrinho está vazio.";
        return;
    }

    // Monta itens com quantidade
    const grupos = {};
    carrinho.forEach(p => {
        if (!grupos[p.id]) grupos[p.id] = { ...p, quantidade: 0 };
        grupos[p.id].quantidade += 1;
    });

    const compras = JSON.parse(localStorage.getItem("compras")) || [];
    const id = "CP" + String(compras.length + 1).padStart(3, "0");
    compras.push({
        id,
        cliente: usuarioLogado,
        itens: Object.values(grupos),
        total: carrinho.reduce((acc, p) => acc + p.preco, 0),
        data: new Date().toLocaleString("pt-BR")
    });
    localStorage.setItem("compras", JSON.stringify(compras));

    carrinho = [];
    atualizarCarrinho();
    msg.textContent = "Compra finalizada! ID: " + id;
});