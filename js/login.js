const ADMIN_EMAIL = "admin";
const ADMIN_SENHA = "123456";
 
renderNav("../");
 
const formLogin = document.querySelector('.login-form');
const inputsLogin = document.querySelectorAll('.login_input');
const buttonLogin = document.querySelector('.login_button');
 
inputsLogin.forEach(input => input.addEventListener('input', () => {
    const filled = [...inputsLogin].every(i => i.value.trim() !== "");
    buttonLogin.disabled = !filled;
}));
 
formLogin.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value.trim();
 
    // Verifica admin
    if (email === ADMIN_EMAIL && senha === ADMIN_SENHA) {
        localStorage.setItem('usuarioLogado', ADMIN_EMAIL);
        window.location.href = '../index.html';
        return;
    }
 
    // Verifica clientes
    const clientes = JSON.parse(localStorage.getItem('clientes')) || [];
    const usuario = clientes.find(c => c.email === email && c.senha === senha);
 
    if (usuario) {
        localStorage.setItem('usuarioLogado', usuario.email);
        window.location.href = '../index.html';
    } else {
        alert("E-mail ou senha inválidos! Se não tem conta, cadastre-se.");
    }
});
