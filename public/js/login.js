// Comportamento da pagina de login.

/**
 * Processa o formulario de login.
 * @param {SubmitEvent} event Evento de envio do formulario.
 * @returns {Promise<void>} Nao retorna valor.
 */
async function handleLogin(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');

  try {
    setButtonLoading(button, true);
    const payload = {
      email: form.email.value,
      senha: form.senha.value
    };
    const response = await apiRequest('auth/login', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    setToken(response.data.token);
    setUser(response.data.user);
    // Redirecionamento relativo — a página login está em public/pages/
    window.location.href = 'dashboard.html';
  } catch (error) {
    showToast(error.message || 'Erro desconhecido', 'danger');
  } finally {
    setButtonLoading(button, false);
  }
}

const loginForm = document.getElementById('login-form');
if (loginForm) {
  loginForm.addEventListener('submit', handleLogin);
}
