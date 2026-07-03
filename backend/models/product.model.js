/**
 * Campos que representam a tabela produtos.
 * @returns {Array<string>} Lista de colunas do modelo.
 */
function getProductFields() {
  return [
    'id',
    'categoria_id',
    'fornecedor_id',
    'nome',
    'descricao',
    'codigo_barras',
    'sku',
    'imagem_url',
    'quantidade_atual',
    'estoque_minimo',
    'preco_custo',
    'preco_venda',
    'status',
    'created_at',
    'updated_at',
    'deleted_at'
  ];
}

module.exports = { getProductFields };
