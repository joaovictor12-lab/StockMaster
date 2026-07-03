/**
 * Campos que representam a tabela usuarios.
 * @returns {Array<string>} Lista de colunas do modelo.
 */
function getUserFields() {
  return ['id', 'permissao_id', 'nome', 'email', 'senha_hash', 'cargo', 'status', 'created_at', 'updated_at', 'deleted_at'];
}

module.exports = { getUserFields };
