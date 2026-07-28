// Funcoes de interface (usadas a partir de pages/*.html)

function requireAuth() {
  if (!getToken()) {
    // estamos em public/pages/*, então redirecionamos para login.html relativo
    window.location.href = 'login.html';
  }
}

function showToast(message, type = 'primary') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const element = document.createElement('div');
  element.className = `toast align-items-center text-bg-${type} border-0`;
  element.setAttribute('role', 'alert');
  element.setAttribute('aria-live', 'assertive');
  element.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Fechar"></button>
    </div>
  `;
  container.appendChild(element);
  const toast = new bootstrap.Toast(element);
  toast.show();
  element.addEventListener('hidden.bs.toast', () => element.remove());
}

function setButtonLoading(button, loading) {
  if (!button) return;
  button.disabled = loading;
  if (loading) {
    button.dataset.originalHtml = button.innerHTML;
    button.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Processando';
    return;
  }
  button.innerHTML = button.dataset.originalHtml || button.innerHTML;
}

function renderSidebar(activeKey) {
  const host = document.getElementById('sidebar');
  const user = getUser();
  if (!host) return;

  const items = [
    { key: 'dashboard', href: 'dashboard.html', icon: 'bi-speedometer2', label: 'Dashboard' },
    { key: 'produtos', href: 'produtos.html', icon: 'bi-box-seam', label: 'Produtos' },
    { key: 'movimentacoes', href: 'movimentacoes.html', icon: 'bi-arrow-left-right', label: 'Movimentacoes' },
    { key: 'relatorios', href: 'relatorios.html', icon: 'bi-file-earmark-bar-graph', label: 'Relatorios' }
  ];

  host.innerHTML = `
    <div class="st-sidebar p-3" id="sidebar-panel">
      <div class="d-flex align-items-center gap-2 mb-4">
        <i class="bi bi-boxes fs-3 text-primary"></i>
        <div>
          <strong>StockMaster Pro</strong>
          <div class="small text-white-50">${user ? (user.nome || user.name) : 'Usuário'}</div>
        </div>
      </div>
      <nav class="nav flex-column gap-1">
        ${items.map((item) => `
          <a class="nav-link ${item.key === activeKey ? 'active' : ''}" href="${item.href}">
            <i class="bi ${item.icon} me-2"></i>${item.label}
          </a>
        `).join('')}
      </nav>
      <button class="btn btn-outline-light w-100 mt-4" id="logout-button" type="button">
        <i class="bi bi-box-arrow-right me-2"></i>Sair
      </button>
    </div>
  `;

  const logoutBtn = document.getElementById('logout-button');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      clearSession();
      window.location.href = 'login.html';
    });
  }
}

function bindSidebarToggle() {
  const button = document.getElementById('sidebar-toggle');
  const panel = document.getElementById('sidebar-panel');
  if (!button || !panel) return;

  button.addEventListener('click', () => {
    panel.classList.toggle('is-open');
  });
}

function formatCurrency(value) {
  return Number(value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
