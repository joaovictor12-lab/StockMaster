// Comportamento da pagina de dashboard.
requireAuth();
renderSidebar('dashboard');
bindSidebarToggle();

/**
 * Atualiza um card de metrica.
 * @param {string} id ID do elemento no DOM.
 * @param {string|number} value Valor a ser exibido.
 * @returns {void} Nao retorna valor.
 */
function setMetric(id, value) {
  document.getElementById(id).textContent = value;
}

/**
 * Carrega as metricas principais do dashboard.
 * @returns {Promise<void>} Nao retorna valor.
 */
async function loadMetrics() {
  const response = await apiRequest('/dashboard/metrics');
  const metrics = response.data;
  setMetric('metric-stock', Number(metrics.total_estoque).toLocaleString('pt-BR'));
  setMetric('metric-value', formatCurrency(metrics.valor_total));
  setMetric('metric-low', metrics.produtos_baixo_estoque);
  setMetric('metric-products', metrics.total_produtos);
}

/**
 * Renderiza o grafico de estoque por categoria.
 * @returns {Promise<void>} Nao retorna valor.
 */
async function loadChart() {
  const response = await apiRequest('/dashboard/chart');
  const context = document.getElementById('stock-chart');

  new Chart(context, {
    type: 'bar',
    data: {
      labels: response.data.labels,
      datasets: [{
        label: 'Quantidade em estoque',
        data: response.data.values,
        backgroundColor: '#0d6efd'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } }
    }
  });
}

/**
 * Inicializa os dados da pagina.
 * @returns {Promise<void>} Nao retorna valor.
 */
async function initDashboard() {
  try {
    await Promise.all([loadMetrics(), loadChart()]);
  } catch (error) {
    showToast(error.message, 'danger');
  }
}

initDashboard();
