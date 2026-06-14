const produtos = [
    { id: "P001", nome: "Figurinha1", descricao: "Descrição da Figurinha1", preco: 5.00, imagem: "../assets/figurinha.jpg" },
    { id: "P002", nome: "Carta1", descricao: "Descrição da Carta1", preco: 10.00, imagem: "../assets/carta.jpg" },
    { id: "P003", nome: "Figurinha2", descricao: "Descrição da Figurinha2", preco: 6.00, imagem: "../assets/figurinha.jpg" },
    { id: "P004", nome: "Carta2", descricao: "Descrição da Carta2", preco: 12.00, imagem: "../assets/carta.jpg" },
    { id: "P005", nome: "Figurinha3", descricao: "Descrição da Figurinha3", preco: 7.00, imagem: "../assets/figurinha.jpg" },
    { id: "P006", nome: "Carta3", descricao: "Descrição da Carta3", preco: 14.00, imagem: "../assets/carta.jpg" },
    { id: "P007", nome: "Figurinha4", descricao: "Descrição da Figurinha4", preco: 8.00, imagem: "../assets/figurinha.jpg" },
    { id: "P008", nome: "Carta4", descricao: "Descrição da Carta4", preco: 16.00, imagem: "../assets/carta.jpg" },
    { id: "P009", nome: "Figurinha5", descricao: "Descrição da Figurinha5", preco: 9.00, imagem: "../assets/figurinha.jpg" },
    { id: "P010", nome: "Carta5", descricao: "Descrição da Carta5", preco: 18.00, imagem: "../assets/carta.jpg" },
    { id: "P011", nome: "Figurinha6", descricao: "Descrição da Figurinha6", preco: 5.50, imagem: "../assets/figurinha.jpg" },
    { id: "P012", nome: "Carta6", descricao: "Descrição da Carta6", preco: 11.00, imagem: "../assets/carta.jpg" },
    { id: "P013", nome: "Figurinha7", descricao: "Descrição da Figurinha7", preco: 6.50, imagem: "../assets/figurinha.jpg" },
    { id: "P014", nome: "Carta7", descricao: "Descrição da Carta7", preco: 13.00, imagem: "../assets/carta.jpg" },
    { id: "P015", nome: "Figurinha8", descricao: "Descrição da Figurinha8", preco: 7.50, imagem: "../assets/figurinha.jpg" },
    { id: "P016", nome: "Carta8", descricao: "Descrição da Carta8", preco: 15.00, imagem: "../assets/carta.jpg" },
    { id: "P017", nome: "Figurinha9", descricao: "Descrição da Figurinha9", preco: 8.50, imagem: "../assets/figurinha.jpg" },
    { id: "P018", nome: "Carta9", descricao: "Descrição da Carta9", preco: 17.00, imagem: "../assets/carta.jpg" },
    { id: "P019", nome: "Figurinha10", descricao: "Descrição da Figurinha10", preco: 9.50, imagem: "../assets/figurinha.jpg" },
    { id: "P020", nome: "Carta10", descricao: "Descrição da Carta10", preco: 19.00, imagem: "../assets/carta.jpg" }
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
