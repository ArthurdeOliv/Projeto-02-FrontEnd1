const produtos = [
    { id: "P001", nome: "Figurinha Neymar", descricao: "Figurinha rara do Neymar.", preco: 5.00, imagem: "../assets/figurinha.jpg" },
    { id: "P002", nome: "Carta O Grande Hacker", descricao: "Carta colecionável O Grande Hacker.", preco: 10.00, imagem: "../assets/carta.jpg" },
    { id: "P003", nome: "Figurinha Bill", descricao: "Figurinha do Bill.", preco: 6.00, imagem: "../assets/bill.jpg" },
    { id: "P004", nome: "Carta Abner", descricao: "Carta colecionável Abner.", preco: 12.00, imagem: "../assets/abner.jpg" },
    { id: "P005", nome: "Figurinha Paquetá", descricao: "Figurinha do Paquetá.", preco: 7.00, imagem: "../assets/paqueta.jpg" },
    { id: "P006", nome: "Carta Rainha", descricao: "Carta brilhante Rainha Elizabeth.", preco: 14.00, imagem: "../assets/rainha.jpg" },
    { id: "P007", nome: "Figurinha Messi", descricao: "Figurinha lendária do Messi Careca.", preco: 8.00, imagem: "../assets/messi.jpg" },
    { id: "P008", nome: "Brutal ", descricao: "Pacote especial UltraBrutal.", preco: 18.00, imagem: "../assets/brutal.jpg" },
    { id: "P009", nome: "Carta Pode Não", descricao: "Carta prateada Pode Não.", preco: 16.00, imagem: "../assets/podenao.webp" },
    { id: "P010", nome: "Figurinha Gato", descricao: "Figurinha edição limitada Gato lambusado", preco: 9.00, imagem: "../assets/gato.jpg" }
]

let carrinho = []

function carregarProdutos() {
    const grid = document.getElementById("gridProdutos")
    grid.innerHTML = ""
    produtos.forEach(prod => {
        const item = document.createElement("div")
        item.className = "item"
        item.innerHTML = `
            <img src="${prod.imagem}" alt="${prod.nome}">
            <h3>${prod.nome}</h3>
            <p>${prod.descricao}</p>
            <span>R$ ${prod.preco.toFixed(2)}</span><br>
            <button onclick="adicionarCarrinho('${prod.id}')">Adicionar</button>
        `
        grid.appendChild(item)
    })
}

function adicionarCarrinho(id) {
    const produto = produtos.find(p => p.id === id)
    carrinho.push(produto)
    atualizarCarrinho()
}

function atualizarCarrinho() {
    const itensDiv = document.getElementById("itensCarrinho")
    itensDiv.innerHTML = ""
    let total = 0
    carrinho.forEach((prod, index) => {
        total += prod.preco
        const item = document.createElement("p")
        item.textContent = `${prod.nome} - R$ ${prod.preco.toFixed(2)} `
        const btnRemover = document.createElement("button")
        btnRemover.textContent = "Remover"
        btnRemover.onclick = () => removerCarrinho(index)
        item.appendChild(btnRemover)
        itensDiv.appendChild(item)
    })
    document.getElementById("totalCarrinho").textContent = total.toFixed(2)
}

function removerCarrinho(index) {
    carrinho.splice(index, 1)
    atualizarCarrinho()
}

function finalizarCompra() {
    const usuarioLogado = localStorage.getItem("usuarioLogado")
    if (!usuarioLogado) {
        document.getElementById("mensagemCompra").textContent = "Você precisa estar logado para finalizar a compra."
        return
    }
    if (carrinho.length === 0) {
        document.getElementById("mensagemCompra").textContent = "Seu carrinho está vazio."
        return
    }
    let compras = JSON.parse(localStorage.getItem("compras")) || []
    const idCompra = "CP" + String(compras.length + 1).padStart(3, "0")
    const novaCompra = {
        id: idCompra,
        cliente: usuarioLogado,
        itens: carrinho,
        total: carrinho.reduce((acc, p) => acc + p.preco, 0),
        data: new Date().toLocaleString()
    }
    compras.push(novaCompra)
    localStorage.setItem("compras", JSON.stringify(compras))
    carrinho = []
    atualizarCarrinho()
    document.getElementById("mensagemCompra").textContent = "Compra finalizada com sucesso! ID: " + idCompra
}

document.getElementById("btnFinalizar").addEventListener("click", finalizarCompra)
carregarProdutos()
