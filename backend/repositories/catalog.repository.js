const { query } = require('../config/database');

/**
 * Lista categorias ativas para formularios.
 * @returns {Promise<Array<object>>} Categorias ativas.
 */
async function listCategories() {
  const result = await query(
    `SELECT id, nome
       FROM categorias
      WHERE deleted_at IS NULL AND status = 'ativo'
      ORDER BY nome ASC`
  );
  return result.rows;
}

/**
 * Lista fornecedores ativos para formularios.
 * @returns {Promise<Array<object>>} Fornecedores ativos.
 */
async function listSuppliers() {
  const result = await query(
    `SELECT id, nome
       FROM fornecedores
      WHERE deleted_at IS NULL AND status = 'ativo'
      ORDER BY nome ASC`
  );
  return result.rows;
}

module.exports = { listCategories, listSuppliers };
