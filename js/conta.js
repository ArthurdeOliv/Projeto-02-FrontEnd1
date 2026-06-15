renderNav("../");

const usuarioLogado = localStorage.getItem("usuarioLogado");

if (!usuarioLogado) {
    alert("Você precisa estar logado para acessar sua conta.");
    window.location.href = "login.html";
}

const main = document.getElementById("conteudoConta");

function logout() {
    localStorage.removeItem("usuarioLogado");
    window.location.href = "../index.html";
}

if (usuarioLogado === "admin") {
    main.innerHTML = `
        <section class="dados-cliente">
            <h2>Painel do Administrador</h2>
            <p><strong>Conta:</strong> admin</p>
            <p><strong>Perfil:</strong> Administrador</p>
            <a href="relatorios.html" class="btn-conta">Ver Relatórios</a>
            <button id="btnLogout" class="btn-conta btn-sair">Sair da conta</button>
        </section>
    `;

} else {
    const clientes = JSON.parse(localStorage.getItem("clientes")) || [];
    const cliente  = clientes.find(c => c.email === usuarioLogado);

    if (!cliente) {
        alert("Usuário não encontrado.");
        window.location.href = "login.html";
    }

    const compras = JSON.parse(localStorage.getItem("compras")) || [];
    const minhasCompras = compras.filter(c => c.cliente === usuarioLogado);

    let linhasCompras = "<tr><td colspan='4'>Nenhuma compra realizada ainda.</td></tr>";
    if (minhasCompras.length > 0) {
        linhasCompras = minhasCompras.map(c => {
            const itens = c.itens.map(i => i.quantidade > 1 ? `${i.nome} (x${i.quantidade})` : i.nome).join(", ");
            return `<tr>
                <td>${c.id}</td>
                <td>${itens}</td>
                <td>R$ ${c.total.toFixed(2)}</td>
                <td>${c.data}</td>
            </tr>`;
        }).join("");
    }

    main.innerHTML = `
        <section class="dados-cliente">
            <h2>Meus Dados</h2>
            <p><strong>ID:</strong> ${cliente.id}</p>
            <p><strong>Nome:</strong> ${cliente.nome}</p>
            <p><strong>E-mail:</strong> ${cliente.email}</p>
            <p><strong>CPF:</strong> ${cliente.cpf}</p>
            <a href="editarDados.html" class="btn-conta">Editar Dados</a>
            <button id="btnLogout" class="btn-conta btn-sair">Sair da conta</button>
        </section>

        <section class="historico-compras">
            <h2>Histórico de Compras</h2>
            <table id="tabelaCompras">
                <thead>
                    <tr><th>ID</th><th>Itens</th><th>Total</th><th>Data</th></tr>
                </thead>
                <tbody>${linhasCompras}</tbody>
            </table>
        </section>
    `;
}

document.getElementById("btnLogout").addEventListener("click", logout);