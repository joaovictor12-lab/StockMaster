/**
 * Envia uma resposta JSON padronizada de sucesso.
 * @param {import('express').Response} res Resposta HTTP.
 * @param {number} statusCode Codigo de status HTTP.
 * @param {object|Array<object>} data Dados retornados pela API.
 * @param {object|null} meta Metadados opcionais.
 * @returns {import('express').Response} Resposta Express.
 */
function sendSuccess(res, statusCode, data, meta = null) {
  return res.status(statusCode).json({
    success: true,
    data,
    meta
  });
}

module.exports = { sendSuccess };
