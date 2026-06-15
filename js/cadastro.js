renderNav("../");

const formCadastro = document.querySelector('.cadastro-form');
const buttonCadastro = document.querySelector('.cadastro_button');

formCadastro.addEventListener('input', () => {
    const nome  = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value.trim();
    const cpf   = document.getElementById('cpf').value.trim();
    buttonCadastro.disabled = !(nome && email && senha && cpf);
});

formCadastro.addEventListener('submit', (event) => {
    event.preventDefault();

    const nome  = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value.trim();
    const cpf   = document.getElementById('cpf').value.trim();

    let clientes = JSON.parse(localStorage.getItem('clientes')) || [];

    if (clientes.find(c => c.email === email)) {
        alert("Este e-mail já está cadastrado.");
        return;
    }

    const id = 'C' + String(clientes.length + 1).padStart(3, '0');
    clientes.push({ id, nome, email, senha, cpf });
    localStorage.setItem('clientes', JSON.stringify(clientes));

    alert("Cadastro realizado! Seu ID: " + id + "\nFaça login para continuar.");
    window.location.href = 'login.html';
});