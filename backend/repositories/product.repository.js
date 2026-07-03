const { query } = require('../config/database');

/**
 * Lista produtos ativos com filtros e paginacao.
 * @param {object} filters Filtros de busca.
 * @param {number} limit Limite de registros.
 * @param {number} offset Deslocamento da pagina.
 * @returns {Promise<Array<object>>} Lista de produtos.
 */
async function list(filters, limit, offset) {
  const params = [];
  const where = ['p.deleted_at IS NULL'];

  if (filters.search) {
    params.push(`%${filters.search}%`);
    where.push(`(p.nome ILIKE $${params.length} OR p.codigo_barras ILIKE $${params.length} OR p.sku ILIKE $${params.length})`);
  }

  if (filters.status) {
    params.push(filters.status);
    where.push(`p.status = $${params.length}`);
  }

  params.push(limit, offset);
  const result = await query(
    `SELECT p.*, c.nome AS categoria_nome, f.nome AS fornecedor_nome
       FROM produtos p
       LEFT JOIN categorias c ON c.id = p.categoria_id
       LEFT JOIN fornecedores f ON f.id = p.fornecedor_id
      WHERE ${where.join(' AND ')}
      ORDER BY p.nome ASC
      LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params
  );
  return result.rows;
}

/**
 * Conta produtos ativos com filtros aplicados.
 * @param {object} filters Filtros de busca.
 * @returns {Promise<number>} Total de produtos encontrados.
 */
async function count(filters) {
  const params = [];
  const where = ['deleted_at IS NULL'];

  if (filters.search) {
    params.push(`%${filters.search}%`);
    where.push(`(nome ILIKE $${params.length} OR codigo_barras ILIKE $${params.length} OR sku ILIKE $${params.length})`);
  }

  if (filters.status) {
    params.push(filters.status);
    where.push(`status = $${params.length}`);
  }

  const result = await query(`SELECT COUNT(*)::int AS total FROM produtos WHERE ${where.join(' AND ')}`, params);
  return result.rows[0].total;
}

/**
 * Busca um produto ativo por ID.
 * @param {string} id ID UUID do produto.
 * @returns {Promise<object|null>} Produto encontrado ou nulo.
 */
async function findById(id) {
  const result = await query(
    `SELECT p.*, c.nome AS categoria_nome, f.nome AS fornecedor_nome
       FROM produtos p
       LEFT JOIN categorias c ON c.id = p.categoria_id
       LEFT JOIN fornecedores f ON f.id = p.fornecedor_id
      WHERE p.id = $1 AND p.deleted_at IS NULL
      LIMIT 1`,
    [id]
  );
  return result.rows[0] || null;
}

/**
 * Cria um novo produto.
 * @param {object} data Dados normalizados do produto.
 * @returns {Promise<object>} Produto criado.
 */
async function create(data) {
  const result = await query(
    `INSERT INTO produtos (
       categoria_id, fornecedor_id, nome, descricao, codigo_barras, sku,
       imagem_url, quantidade_atual, estoque_minimo, preco_custo, preco_venda, status
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
     RETURNING *`,
    [
      data.categoria_id,
      data.fornecedor_id,
      data.nome,
      data.descricao,
      data.codigo_barras,
      data.sku,
      data.imagem_url,
      data.quantidade_atual,
      data.estoque_minimo,
      data.preco_custo,
      data.preco_venda,
      data.status
    ]
  );
  return result.rows[0];
}

/**
 * Atualiza um produto existente.
 * @param {string} id ID UUID do produto.
 * @param {object} data Dados atualizados do produto.
 * @returns {Promise<object|null>} Produto atualizado ou nulo.
 */
async function update(id, data) {
  const result = await query(
    `UPDATE produtos
        SET categoria_id = $2,
            fornecedor_id = $3,
            nome = $4,
            descricao = $5,
            codigo_barras = $6,
            sku = $7,
            imagem_url = COALESCE($8, imagem_url),
            quantidade_atual = $9,
            estoque_minimo = $10,
            preco_custo = $11,
            preco_venda = $12,
            status = $13
      WHERE id = $1 AND deleted_at IS NULL
      RETURNING *`,
    [
      id,
      data.categoria_id,
      data.fornecedor_id,
      data.nome,
      data.descricao,
      data.codigo_barras,
      data.sku,
      data.imagem_url,
      data.quantidade_atual,
      data.estoque_minimo,
      data.preco_custo,
      data.preco_venda,
      data.status
    ]
  );
  return result.rows[0] || null;
}

/**
 * Realiza soft delete de um produto.
 * @param {string} id ID UUID do produto.
 * @returns {Promise<object|null>} Produto desativado ou nulo.
 */
async function softDelete(id) {
  const result = await query(
    `UPDATE produtos
        SET deleted_at = NOW(), status = 'inativo'
      WHERE id = $1 AND deleted_at IS NULL
      RETURNING *`,
    [id]
  );
  return result.rows[0] || null;
}

module.exports = { list, count, findById, create, update, softDelete };
