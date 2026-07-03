const { Pool } = require('pg');
const { env } = require('./env');

const pool = new Pool({
  connectionString: env.databaseUrl,
  ssl: env.nodeEnv === 'production' ? { rejectUnauthorized: false } : false
});

/**
 * Executa uma consulta SQL usando o pool de conexoes.
 * @param {string} text Consulta SQL parametrizada.
 * @param {Array<unknown>} params Parametros enviados para o PostgreSQL.
 * @returns {Promise<import('pg').QueryResult>} Resultado bruto retornado pelo banco.
 */
function query(text, params = []) {
  return pool.query(text, params);
}

/**
 * Recupera um cliente dedicado para transacoes.
 * @returns {Promise<import('pg').PoolClient>} Cliente conectado ao PostgreSQL.
 */
function getClient() {
  return pool.connect();
}

module.exports = { pool, query, getClient };
