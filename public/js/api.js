// Cliente HTTP centralizado para consumo da API REST.
const API_BASE_URL = '/api/v1';

/**
 * Recupera o token JWT armazenado no navegador.
 * @returns {string|null} Token JWT ou nulo.
 */
function getToken() {
  return localStorage.getItem('stockmaster_token');
}

/**
 * Salva o token JWT no navegador.
 * @param {string} token Token JWT recebido no login.
 * @returns {void} Nao retorna valor.
 */
function setToken(token) {
  localStorage.setItem('stockmaster_token', token);
}

/**
 * Remove dados de sessao do navegador.
 * @returns {void} Nao retorna valor.
 */
function clearSession() {
  localStorage.removeItem('stockmaster_token');
  localStorage.removeItem('stockmaster_user');
}

/**
 * Salva dados publicos do usuario autenticado.
 * @param {object} user Dados publicos do usuario.
 * @returns {void} Nao retorna valor.
 */
function setUser(user) {
  localStorage.setItem('stockmaster_user', JSON.stringify(user));
}

/**
 * Recupera dados publicos do usuario autenticado.
 * @returns {object|null} Usuario autenticado ou nulo.
 */
function getUser() {
  const rawUser = localStorage.getItem('stockmaster_user');
  return rawUser ? JSON.parse(rawUser) : null;
}

/**
 * Executa uma requisicao HTTP com tratamento de erro padronizado.
 * @param {string} path Caminho relativo da API.
 * @param {object} options Opcoes aceitas pelo fetch.
 * @returns {Promise<object>} Corpo JSON retornado pela API.
 */
async function apiRequest(path, options = {}) {
  const headers = new Headers(options.headers || {});
  const token = getToken();

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  if (!(options.body instanceof FormData) && options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
  const payload = await response.json().catch(() => ({ message: 'Resposta invalida da API.' }));

  if (!response.ok) {
    throw new Error(payload.message || 'Falha na requisicao.');
  }

  return payload;
}
