const { sendSuccess } = require('../utils/response');

/**
 * Retorna o status operacional basico da API.
 * @param {import('express').Request} req Requisicao HTTP.
 * @param {import('express').Response} res Resposta HTTP.
 * @returns {import('express').Response} Status da API.
 */
function getHealth(req, res) {
  return sendSuccess(res, 200, {
    service: 'StockMaster Pro API',
    status: 'online',
    timestamp: new Date().toISOString()
  });
}

module.exports = { getHealth };
