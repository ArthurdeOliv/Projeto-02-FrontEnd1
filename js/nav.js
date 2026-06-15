function renderNav() {
    const usuarioLogado = localStorage.getItem("usuarioLogado");
    const clientes = JSON.parse(localStorage.getItem("clientes")) || [];

    const emPages = window.location.pathname.includes("/pages/");
    const prefix  = emPages ? "" : "pages/";
    const inicio  = emPages ? "../index.html" : "index.html";

    let nomeExibido = null;
    if (usuarioLogado === "admin") {
        nomeExibido = "Admin";
    } else if (usuarioLogado) {
        const cliente = clientes.find(c => c.email === usuarioLogado);
        if (cliente) nomeExibido = cliente.nome;
    }

    let navHTML = `
        <li><a href="${inicio}">Início</a></li>
        <li><a href="${prefix}loja.html">Loja</a></li>
    `;

    if (nomeExibido) {
        navHTML += `<li><a href="${prefix}conta.html">Bem-vindo, ${nomeExibido}</a></li>`;
    } else {
        navHTML += `<li><a href="${prefix}login.html">Login</a></li>`;
    }

    document.querySelector("header nav ul").innerHTML = navHTML;
}