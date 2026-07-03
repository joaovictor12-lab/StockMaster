/**
 * Campos comuns das tabelas de catalogo.
 * @returns {Array<string>} Lista de colunas comuns.
 */
function getCatalogBaseFields() {
  return ['id', 'nome', 'descricao', 'status', 'created_at', 'updated_at', 'deleted_at'];
}

module.exports = { getCatalogBaseFields };
