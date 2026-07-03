// Funcoes de interface compartilhadas pelas paginas internas.

/**
 * Redireciona visitantes nao autenticados para o login.
 * @returns {void} Nao retorna valor.
 */
function requireAuth() {
  if (!getToken()) {
    window.location.href = '/pages/login.html';
  }
}

/**
 * Mostra um toast Bootstrap com mensagem.
 * @param {string} message Texto exibido no toast.
 * @param {string} type Classe contextual do Bootstrap.
 * @returns {void} Nao retorna valor.
 */
function showToast(message, type = 'primary') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const element = document.createElement('div');
  element.className = `toast align-items-center text-bg-${type} border-0`;
  element.setAttribute('role', 'alert');
  element.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `;
  container.appendChild(element);
  const toast = new bootstrap.Toast(element);
  toast.show();
  element.addEventListener('hidden.bs.toast', () => element.remove());
}

/**
 * Alterna estado de carregamento de um botao.
 * @param {HTMLButtonElement} button Botao acionado pelo usuario.
 * @param {boolean} loading Define se o spinner deve aparecer.
 * @returns {void} Nao retorna valor.
 */
function setButtonLoading(button, loading) {
  if (!button) return;
  button.disabled = loading;
  if (loading) {
    button.dataset.originalHtml = button.innerHTML;
    button.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Processando';
    return;
  }
  button.innerHTML = button.dataset.originalHtml || button.innerHTML;
}

/**
 * Renderiza a sidebar padrao nas paginas internas.
 * @param {string} activeKey Chave do menu ativo.
 * @returns {void} Nao retorna valor.
 */
function renderSidebar(activeKey) {
  const host = document.getElementById('sidebar');
  const user = getUser();
  if (!host) return;

  const items = [
    { key: 'dashboard', href: '/pages/dashboard.html', icon: 'bi-speedometer2', label: 'Dashboard' },
    { key: 'produtos', href: '/pages/produtos.html', icon: 'bi-box-seam', label: 'Produtos' },
    { key: 'movimentacoes', href: '/pages/movimentacoes.html', icon: 'bi-arrow-left-right', label: 'Movimentacoes' },
    { key: 'relatorios', href: '/pages/relatorios.html', icon: 'bi-file-earmark-bar-graph', label: 'Relatorios' }
  ];

  host.innerHTML = `
    <div class="st-sidebar p-3" id="sidebar-panel">
      <div class="d-flex align-items-center gap-2 mb-4">
        <i class="bi bi-boxes fs-3 text-primary"></i>
        <div>
          <strong>StockMaster Pro</strong>
          <div class="small text-white-50">${user ? user.nome : 'Usuario'}</div>
        </div>
      </div>
      <nav class="nav flex-column gap-1">
        ${items.map((item) => `
          <a class="nav-link ${item.key === activeKey ? 'active' : ''}" href="${item.href}">
            <i class="bi ${item.icon} me-2"></i>${item.label}
          </a>
        `).join('')}
      </nav>
      <button class="btn btn-outline-light w-100 mt-4" id="logout-button">
        <i class="bi bi-box-arrow-right me-2"></i>Sair
      </button>
    </div>
  `;

  document.getElementById('logout-button').addEventListener('click', () => {
    clearSession();
    window.location.href = '/pages/login.html';
  });
}

/**
 * Configura o botao hamburger em telas pequenas.
 * @returns {void} Nao retorna valor.
 */
function bindSidebarToggle() {
  const button = document.getElementById('sidebar-toggle');
  const panel = document.getElementById('sidebar-panel');
  if (!button || !panel) return;

  button.addEventListener('click', () => {
    panel.classList.toggle('is-open');
  });
}

/**
 * Formata valores monetarios em Real brasileiro.
 * @param {number} value Valor numerico bruto.
 * @returns {string} Valor formatado.
 */
function formatCurrency(value) {
  return Number(value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
