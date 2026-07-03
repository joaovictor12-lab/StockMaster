/**
 * Calcula parametros seguros de paginacao.
 * @param {object} query Query string recebida pela rota.
 * @returns {{page: number, limit: number, offset: number}} Dados de paginacao.
 */
function getPagination(query) {
  const page = Math.max(Number.parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(Number.parseInt(query.limit, 10) || 10, 1), 100);
  return { page, limit, offset: (page - 1) * limit };
}

/**
 * Monta metadados de paginacao para respostas JSON.
 * @param {number} total Total de registros encontrados.
 * @param {number} page Pagina atual.
 * @param {number} limit Limite por pagina.
 * @returns {{total: number, page: number, limit: number, pages: number}} Metadados calculados.
 */
function buildPaginationMeta(total, page, limit) {
  return {
    total,
    page,
    limit,
    pages: Math.ceil(total / limit)
  };
}

module.exports = { getPagination, buildPaginationMeta };
