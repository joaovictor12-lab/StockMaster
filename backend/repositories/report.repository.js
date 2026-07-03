const { query } = require('../config/database');

/**
 * Lista produtos ativos para relatorio de estoque.
 * @returns {Promise<Array<object>>} Linhas do relatorio de estoque.
 */
async function listStockReport() {
  const result = await query(
    `SELECT p.nome,
            p.codigo_barras,
            COALESCE(c.nome, '-') AS categoria,
            COALESCE(f.nome, '-') AS fornecedor,
            p.quantidade_atual,
            p.estoque_minimo,
            p.preco_custo,
            (p.quantidade_atual * p.preco_custo) AS valor_total,
            p.status
       FROM produtos p
       LEFT JOIN categorias c ON c.id = p.categoria_id
       LEFT JOIN fornecedores f ON f.id = p.fornecedor_id
      WHERE p.deleted_at IS NULL
      ORDER BY p.nome ASC`
  );
  return result.rows;
}

/**
 * Lista movimentacoes para relatorio operacional.
 * @param {object} filters Filtros de data opcionais.
 * @returns {Promise<Array<object>>} Linhas do relatorio de movimentacoes.
 */
async function listMovementReport(filters) {
  const params = [];
  const where = ['1 = 1'];

  if (filters.startDate) {
    params.push(filters.startDate);
    where.push(`m.created_at >= $${params.length}`);
  }

  if (filters.endDate) {
    params.push(filters.endDate);
    where.push(`m.created_at < ($${params.length}::date + INTERVAL '1 day')`);
  }

  const result = await query(
    `SELECT m.created_at,
            COALESCE(p.nome, m.produto_id::text) AS produto,
            COALESCE(u.nome, '-') AS usuario,
            m.tipo,
            m.quantidade,
            m.preco_custo,
            m.observacao
       FROM movimentacoes m
       LEFT JOIN produtos p ON p.id = m.produto_id
       LEFT JOIN usuarios u ON u.id = m.usuario_id
      WHERE ${where.join(' AND ')}
      ORDER BY m.created_at DESC`,
    params
  );
  return result.rows;
}

module.exports = { listStockReport, listMovementReport };
