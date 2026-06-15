const emailLogado = localStorage.getItem('usuarioLogado');

if (!emailLogado) {
  alert("Você precisa estar logado para editar seus dados.");
  window.location.href = 'login.html';
}

let clientes = JSON.parse(localStorage.getItem('clientes')) || [];
const indice = clientes.findIndex(c => c.email === emailLogado);

if (indice === -1) {
  alert("Usuário não encontrado.");
  window.location.href = 'login.html';
}

const cliente = clientes[indice];

document.getElementById('id').value = cliente.id;
document.getElementById('nome').value = cliente.nome;
document.getElementById('email').value = cliente.email;
document.getElementById('senha').value = cliente.senha;
document.getElementById('cpf').value = cliente.cpf;

document.getElementById('formEditar').addEventListener('submit', (event) => {
  event.preventDefault();

  clientes[indice].nome = document.getElementById('nome').value.trim();
  clientes[indice].email = document.getElementById('email').value.trim();
  clientes[indice].senha = document.getElementById('senha').value.trim();
  clientes[indice].cpf = document.getElementById('cpf').value.trim();

  localStorage.setItem('clientes', JSON.stringify(clientes));

  localStorage.setItem('usuarioLogado', clientes[indice].email);

  alert("Dados atualizados com sucesso!");
});