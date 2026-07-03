const { getClient } = require('../config/database');

/**
 * Registra uma movimentacao e atualiza o saldo em uma transacao.
 * @param {object} data Dados da movimentacao.
 * @returns {Promise<object>} Movimentacao criada.
 */
async function createMovement(data) {
  const client = await getClient();

  try {
    await client.query('BEGIN');

    const productResult = await client.query(
      `SELECT id, quantidade_atual, estoque_minimo
         FROM produtos
        WHERE id = $1 AND deleted_at IS NULL
        FOR UPDATE`,
      [data.produto_id]
    );

    const product = productResult.rows[0] || null;
    if (!product) {
      await client.query('ROLLBACK');
      return null;
    }

    const currentQuantity = Number(product.quantidade_atual);
    const movementQuantity = Number(data.quantidade);
    const nextQuantity = data.tipo === 'out'
      ? currentQuantity - movementQuantity
      : currentQuantity + movementQuantity;

    if (nextQuantity < 0) {
      await client.query('ROLLBACK');
      return { insufficientStock: true, currentQuantity };
    }

    const movementResult = await client.query(
      `INSERT INTO movimentacoes (produto_id, usuario_id, tipo, quantidade, preco_custo, observacao)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [data.produto_id, data.usuario_id, data.tipo, data.quantidade, data.preco_custo, data.observacao]
    );

    const status = nextQuantity <= Number(product.estoque_minimo) ? 'baixo_estoque' : 'ativo';
    await client.query(
      `UPDATE produtos
          SET quantidade_atual = $2,
              preco_custo = CASE WHEN $3::numeric IS NULL THEN preco_custo ELSE $3 END,
              status = $4
        WHERE id = $1`,
      [data.produto_id, nextQuantity, data.tipo === 'in' ? data.preco_custo : null, status]
    );

    await client.query('COMMIT');
    return movementResult.rows[0];
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

/**
 * Lista historico de movimentacoes com paginacao.
 * @param {number} limit Limite de registros.
 * @param {number} offset Deslocamento da pagina.
 * @returns {Promise<Array<object>>} Lista de movimentacoes.
 */
async function listHistory(limit, offset) {
  const client = await getClient();
  try {
    const result = await client.query(
      `SELECT m.*, p.nome AS produto_nome, u.nome AS usuario_nome
         FROM movimentacoes m
         LEFT JOIN produtos p ON p.id = m.produto_id
         LEFT JOIN usuarios u ON u.id = m.usuario_id
        ORDER BY m.created_at DESC
        LIMIT $1 OFFSET $2`,
      [limit, offset]
    );
    return result.rows;
  } finally {
    client.release();
  }
}

/**
 * Conta registros do historico de movimentacoes.
 * @returns {Promise<number>} Total de movimentacoes.
 */
async function countHistory() {
  const client = await getClient();
  try {
    const result = await client.query('SELECT COUNT(*)::int AS total FROM movimentacoes');
    return result.rows[0].total;
  } finally {
    client.release();
  }
}

module.exports = { createMovement, listHistory, countHistory };
