const fs = require('fs/promises');
const path = require('path');
const { query, pool } = require('../backend/config/database');

/**
 * Resolve o caminho do arquivo SQL informado no terminal.
 * @param {Array<string>} args Argumentos recebidos pelo processo Node.
 * @returns {string} Caminho absoluto do arquivo SQL.
 */
function resolveSqlPath(args) {
  const relativePath = args[2];
  if (!relativePath) {
    throw new Error('Informe o caminho do arquivo SQL.');
  }
  return path.resolve(process.cwd(), relativePath);
}

/**
 * Executa um arquivo SQL no banco configurado.
 * @param {string} filePath Caminho absoluto do arquivo SQL.
 * @returns {Promise<void>} Nao retorna valor.
 */
async function runSqlFile(filePath) {
  const sql = await fs.readFile(filePath, 'utf8');
  await query(sql);
  console.log(`SQL executado: ${filePath}`);
}

runSqlFile(resolveSqlPath(process.argv))
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
