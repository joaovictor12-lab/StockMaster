require('dotenv').config();

/**
 * Le uma variavel de ambiente com valor padrao.
 * @param {string} key Nome da variavel de ambiente.
 * @param {string} fallback Valor usado quando a variavel nao existe.
 * @returns {string} Valor final da configuracao.
 */
function getEnv(key, fallback) {
  return process.env[key] || fallback;
}

const env = {
  nodeEnv: getEnv('NODE_ENV', 'development'),
  port: getEnv('PORT', '3000'),
  databaseUrl: getEnv('DATABASE_URL', 'postgresql://postgres:postgres@localhost:5432/stockmaster'),
  jwtSecret: getEnv('JWT_SECRET', 'troque-esta-chave-em-producao'),
  jwtExpiresIn: getEnv('JWT_EXPIRES_IN', '8h'),
  corsOrigin: getEnv('CORS_ORIGIN', '*')
};

module.exports = { env };
