const formCadastro = document.querySelector('.cadastro-form');
const buttonCadastro = document.querySelector('.cadastro_button');

function validateCadastro() {
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const senha = document.getElementById('senha').value.trim();
  const cpf = document.getElementById('cpf').value.trim();

  if (nome && email && senha && cpf) {
    buttonCadastro.disabled = false;
  } else {
    buttonCadastro.disabled = true;
  }
}

formCadastro.addEventListener('input', validateCadastro);

formCadastro.addEventListener('submit', (event) => {
  event.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const senha = document.getElementById('senha').value.trim();
  const cpf = document.getElementById('cpf').value.trim();

  let clientes = JSON.parse(localStorage.getItem('clientes')) || [];
  clientes.push({ nome, email, senha, cpf });
  localStorage.setItem('clientes', JSON.stringify(clientes));

  alert("Cadastro realizado com sucesso!");
  window.location.href = 'login.html';
});