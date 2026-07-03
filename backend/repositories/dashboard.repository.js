const { query } = require('../config/database');

/**
 * Busca indicadores consolidados do dashboard.
 * @returns {Promise<object>} Indicadores de estoque.
 */
async function getMetrics() {
  const result = await query(
    `SELECT
       COALESCE(SUM(quantidade_atual), 0)::numeric AS total_estoque,
       COALESCE(SUM(quantidade_atual * preco_custo), 0)::numeric AS valor_total,
       COUNT(*) FILTER (WHERE quantidade_atual <= estoque_minimo)::int AS produtos_baixo_estoque,
       COUNT(*)::int AS total_produtos
     FROM produtos
     WHERE deleted_at IS NULL AND status <> 'inativo'`
  );
  return result.rows[0];
}

/**
 * Busca dados agregados para grafico por categoria.
 * @returns {Promise<Array<object>>} Series prontas para o Chart.js.
 */
async function getChartData() {
  const result = await query(
    `SELECT COALESCE(c.nome, 'Sem categoria') AS label,
            COALESCE(SUM(p.quantidade_atual), 0)::numeric AS value
       FROM produtos p
       LEFT JOIN categorias c ON c.id = p.categoria_id
      WHERE p.deleted_at IS NULL AND p.status <> 'inativo'
      GROUP BY c.nome
      ORDER BY label ASC`
  );
  return result.rows;
}

module.exports = { getMetrics, getChartData };
