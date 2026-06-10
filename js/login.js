const inputs = document.querySelectorAll('.login_input');
const button = document.querySelector('.login_button');
const form = document.querySelector('.login-form');

// Validações específicas para cada tipo de input
const validations = {
  nome: (value) => value.length >= 3,
  email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
  senha: (value) => value.length >= 6,
  cpf: (value) => /^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(value)
};

// Mapear placeholders aos tipos de validação
const placeholderMap = {
  'Nome*': 'nome',
  'Email*': 'email',
  'Senha*': 'senha',
  'Cpf*': 'cpf'
};

const validateAllInputs = () => {
  let allValid = true;

  inputs.forEach((input) => {
    const placeholder = input.getAttribute('placeholder');
    const validationType = placeholderMap[placeholder];
    const isValid = validations[validationType](input.value);

    if (!isValid) {
      allValid = false;
      input.style.borderColor = '#ff6b6b';
    } else {
      input.style.borderColor = '#28a745';
    }
  });

  if (allValid) {
    button.removeAttribute('disabled');
  } else {
    button.setAttribute('disabled', '');
  }
};

const handleSubmit = (event) => {
  event.preventDefault();

  const nomeInput = Array.from(inputs).find(
    input => input.getAttribute('placeholder') === 'Nome*'
  );
  const emailInput = Array.from(inputs).find(
    input => input.getAttribute('placeholder') === 'Email*'
  );
  const senhaInput = Array.from(inputs).find(
    input => input.getAttribute('placeholder') === 'Senha*'
  );
  const cpfInput = Array.from(inputs).find(
    input => input.getAttribute('placeholder') === 'Cpf*'
  );

  localStorage.setItem('Conta', nomeInput.value); 
  localStorage.setItem('Conta', emailInput.value); 
  localStorage.setItem('Conta', senhaInput.value); 
  localStorage.setItem('Conta', cpfInput.value); 
  window.location = 'pages/game.html';
};

inputs.forEach((input) => {
  input.addEventListener('input', validateAllInputs);
});

form.addEventListener('submit', handleSubmit);
