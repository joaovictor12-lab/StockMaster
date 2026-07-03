/**
 * Campos que representam a tabela movimentacoes.
 * @returns {Array<string>} Lista de colunas do modelo.
 */
function getMovementFields() {
  return ['id', 'produto_id', 'usuario_id', 'tipo', 'quantidade', 'preco_custo', 'observacao', 'status', 'created_at', 'updated_at', 'deleted_at'];
}

module.exports = { getMovementFields };
