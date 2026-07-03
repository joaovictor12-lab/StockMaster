const { app } = require('./backend/app');
const { env } = require('./backend/config/env');

/**
 * Inicia o servidor HTTP.
 * @param {number|string} port Porta recebida do ambiente ou configuracao local.
 * @returns {import('http').Server} Instancia do servidor em execucao.
 */
function startServer(port) {
  return app.listen(port, () => {
    console.log(`StockMaster Pro rodando na porta ${port}`);
  });
}

startServer(env.port);
