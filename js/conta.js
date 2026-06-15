function carregarDadosCliente() {
    const usuarioLogado = localStorage.getItem("usuarioLogado")
    if (!usuarioLogado) {
        alert("Você precisa estar logado para acessar sua conta.")
        window.location.href = "login.html"
        return
    }

    const clientes = JSON.parse(localStorage.getItem("clientes")) || []
    const cliente = clientes.find(c => c.email === usuarioLogado)

    if (cliente) {
        document.getElementById("nomeCliente").textContent = cliente.nome
        document.getElementById("emailCliente").textContent = cliente.email
        document.getElementById("cpfCliente").textContent = cliente.cpf
    }
}

function carregarCompras() {
    const usuarioLogado = localStorage.getItem("usuarioLogado")
    const compras = JSON.parse(localStorage.getItem("compras")) || []
    const minhasCompras = compras.filter(c => c.cliente === usuarioLogado)

    const tbody = document.querySelector("#tabelaCompras tbody")
    tbody.innerHTML = ""

    minhasCompras.forEach(compra => {
        const tr = document.createElement("tr")
        tr.innerHTML = `
            <td>${compra.id}</td>
            <td>${compra.itens.map(i => i.nome).join(", ")}</td>
            <td>R$ ${compra.total.toFixed(2)}</td>
            <td>${compra.data}</td>
        `
        tbody.appendChild(tr)
    })
}

function logout() {
    localStorage.removeItem("usuarioLogado")
    window.location.href = "login.html"
}

document.getElementById("btnLogout").addEventListener("click", logout)
document.addEventListener("DOMContentLoaded", () => {
    carregarDadosCliente()
    carregarCompras()
})
