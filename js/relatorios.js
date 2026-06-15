renderNav();

if (localStorage.getItem("usuarioLogado") !== "admin") {
    alert("Acesso restrito ao administrador.");
    window.location.href = "conta.html";
}

const clientes = JSON.parse(localStorage.getItem("clientes")) || [];
const tbodyClientes = document.querySelector("#tabelaClientes tbody");
tbodyClientes.innerHTML = clientes.length
    ? clientes.map(c => `<tr><td>${c.id}</td><td>${c.nome}</td><td>${c.email}</td><td>${c.cpf}</td></tr>`).join("")
    : `<tr><td colspan="4">Nenhum cliente cadastrado.</td></tr>`;

const compras = JSON.parse(localStorage.getItem("compras")) || [];
const tbodyCompras = document.querySelector("#tabelaCompras tbody");
tbodyCompras.innerHTML = compras.length
    ? compras.map(c => {
        const itens = c.itens.map(i => i.quantidade > 1 ? `${i.nome} (x${i.quantidade})` : i.nome).join(", ");
        return `<tr><td>${c.id}</td><td>${c.cliente}</td><td>${itens}</td><td>R$ ${c.total.toFixed(2)}</td><td>${c.data}</td></tr>`;
      }).join("")
    : `<tr><td colspan="5">Nenhuma compra registrada.</td></tr>`;