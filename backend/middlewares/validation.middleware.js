const { validationResult } = require('express-validator');
const { HttpError } = require('../utils/httpError');

/**
 * Converte erros do express-validator em erro HTTP padronizado.
 * @param {import('express').Request} req Requisicao HTTP atual.
 * @param {import('express').Response} res Resposta HTTP.
 * @param {import('express').NextFunction} next Proximo middleware Express.
 * @returns {void} Encaminha a requisicao valida ou erro 400.
 */
function validateRequest(req, res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) {
    next();
    return;
  }

  next(new HttpError(400, 'Dados invalidos.', result.array()));
}

module.exports = { validateRequest };
