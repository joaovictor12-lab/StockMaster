const { query } = require('../config/database');

/**
 * Busca usuario ativo pelo e-mail.
 * @param {string} email E-mail informado no login.
 * @returns {Promise<object|null>} Usuario encontrado ou nulo.
 */
async function findActiveByEmail(email) {
  const result = await query(
    `SELECT id, nome, email, senha_hash, cargo, status
       FROM usuarios
      WHERE email = $1
        AND deleted_at IS NULL
        AND status = 'ativo'
      LIMIT 1`,
    [email]
  );
  return result.rows[0] || null;
}

module.exports = { findActiveByEmail };
