const formLogin = document.querySelector('.login-form');
const inputsLogin = document.querySelectorAll('.login_input');
const buttonLogin = document.querySelector('.login_button');

const validateLogin = () => {
  let allFilled = true;
  inputsLogin.forEach((input) => {
    if (input.value.trim() === "") {
      allFilled = false;
      input.style.borderColor = '#ff6b6b';
    } else {
      input.style.borderColor = '#28a745';
    }
  });
  buttonLogin.disabled = !allFilled;
};

const handleLogin = (event) => {
  event.preventDefault();

  const email = document.getElementById('email').value.trim();
  const senha = document.getElementById('senha').value.trim();

  const clientes = JSON.parse(localStorage.getItem('clientes')) || [];
  const usuario = clientes.find(c => c.email === email && c.senha === senha);

  if (usuario) {
    localStorage.setItem('usuarioLogado', usuario.email);
    alert("Login realizado com sucesso!");
    window.location = '../index.html';
  } else {
    alert("Email ou senha inválidos! Se não tem conta, cadastre-se.");
  }
};

inputsLogin.forEach((input) => input.addEventListener('input', validateLogin));
formLogin.addEventListener('submit', handleLogin);
