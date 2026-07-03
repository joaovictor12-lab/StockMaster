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
    const response = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    setToken(response.data.token);
    setUser(response.data.user);
    window.location.href = '/pages/dashboard.html';
  } catch (error) {
    showToast(error.message, 'danger');
  } finally {
    setButtonLoading(button, false);
  }
}

document.getElementById('login-form').addEventListener('submit', handleLogin);
