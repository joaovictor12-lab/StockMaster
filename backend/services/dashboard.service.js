const dashboardRepository = require('../repositories/dashboard.repository');

/**
 * Retorna metricas consolidadas para os cards do dashboard.
 * @returns {Promise<object>} Indicadores formatados.
 */
async function getMetrics() {
  const metrics = await dashboardRepository.getMetrics();
  return {
    total_estoque: Number(metrics.total_estoque),
    valor_total: Number(metrics.valor_total),
    produtos_baixo_estoque: metrics.produtos_baixo_estoque,
    total_produtos: metrics.total_produtos
  };
}

/**
 * Retorna dados no formato esperado pelo Chart.js.
 * @returns {Promise<object>} Labels e valores do grafico.
 */
async function getChartData() {
  const rows = await dashboardRepository.getChartData();
  return {
    labels: rows.map((row) => row.label),
    values: rows.map((row) => Number(row.value))
  };
}

module.exports = { getMetrics, getChartData };
