// public/js/api.js
// Cliente HTTP centralizado para consumo da API REST (compatível com subdiretórios)
const API_BASE_URL = 'api/v1'; // relativo — não começa com '/' para funcionar em subdiretórios

function getToken() {
  return localStorage.getItem('stockmaster_token');
}

function setToken(token) {
  localStorage.setItem('stockmaster_token', token);
}

function clearSession() {
  localStorage.removeItem('stockmaster_token');
  localStorage.removeItem('stockmaster_user');
}

function setUser(user) {
  localStorage.setItem('stockmaster_user', JSON.stringify(user));
}

function getUser() {
  const rawUser = localStorage.getItem('stockmaster_user');
  return rawUser ? JSON.parse(rawUser) : null;
}

/**
 * Executa uma requisicao HTTP com tratamento de erro padronizado.
 * - path: caminho relativo sem barra inicial, ex: 'auth/login' ou 'dashboard/metrics'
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

  const url = `${API_BASE_URL}/${path}`.replace(/([^:]\/\/)\/+/g, '$1'); // evita // duplicados
  const controller = new AbortController();
  const timeout = options.timeout || 15000; // 15s padrão
  const id = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, { ...options, headers, signal: controller.signal });
    clearTimeout(id);
    const payload = await response.json().catch(() => ({ message: 'Resposta invalida da API.' }));

    if (!response.ok) {
      const msg = payload && payload.message ? payload.message : `Erro ${response.status}`;
      throw new Error(msg);
    }

    return payload;
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('Tempo de resposta da API excedido.');
    }
    throw err;
  }
}
