const bcrypt = require('bcryptjs');
const { query, pool } = require('../backend/config/database');

/**
 * Le uma variavel de ambiente obrigatoria para criacao do administrador.
 * @param {string} key Nome da variavel de ambiente.
 * @param {string} fallback Valor padrao para ambiente local.
 * @returns {string} Valor final da variavel.
 */
function readEnv(key, fallback) {
  return process.env[key] || fallback;
}

/**
 * Busca ou cria a permissao de administrador.
 * @returns {Promise<string>} ID UUID da permissao.
 */
async function ensureAdminPermission() {
  const result = await query(
    `INSERT INTO permissoes (nome, descricao)
     VALUES ('administrador', 'Acesso total ao sistema.')
     ON CONFLICT (nome) DO UPDATE SET descricao = EXCLUDED.descricao
     RETURNING id`
  );
  return result.rows[0].id;
}

/**
 * Cria ou atualiza o usuario administrador inicial.
 * @returns {Promise<void>} Nao retorna valor.
 */
async function createAdmin() {
  const nome = readEnv('ADMIN_NAME', 'Administrador');
  const email = readEnv('ADMIN_EMAIL', 'admin@stockmaster.local');
  const senha = readEnv('ADMIN_PASSWORD', 'Admin@12345');
  const permissaoId = await ensureAdminPermission();
  const senhaHash = await bcrypt.hash(senha, 10);

  await query(
    `INSERT INTO usuarios (permissao_id, nome, email, senha_hash, cargo, status)
     VALUES ($1, $2, $3, $4, 'administrador', 'ativo')
     ON CONFLICT (email) DO UPDATE
       SET nome = EXCLUDED.nome,
           senha_hash = EXCLUDED.senha_hash,
           cargo = 'administrador',
           status = 'ativo',
           deleted_at = NULL`,
    [permissaoId, nome, email, senhaHash]
  );

  console.log(`Administrador pronto: ${email}`);
}

createAdmin()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
