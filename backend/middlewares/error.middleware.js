const multer = require('multer');
const { env } = require('../config/env');

/**
 * Trata qualquer erro da aplicacao e garante resposta JSON ao cliente.
 * @param {Error} error Erro capturado pela cadeia de middlewares.
 * @param {import('express').Request} req Requisicao HTTP atual.
 * @param {import('express').Response} res Resposta HTTP.
 * @param {import('express').NextFunction} next Proximo middleware Express.
 * @returns {import('express').Response} Resposta JSON padronizada.
 */
function errorMiddleware(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  const isMulterSizeError = error instanceof multer.MulterError && error.code === 'LIMIT_FILE_SIZE';
  const statusCode = isMulterSizeError ? 400 : error.statusCode || 500;
  const message = isMulterSizeError ? 'Arquivo excede o limite maximo de 2MB.' : error.message || 'Erro interno do servidor.';

  return res.status(statusCode).json({
    success: false,
    message,
    details: error.details || [],
    stack: env.nodeEnv === 'production' ? undefined : error.stack
  });
}

module.exports = { errorMiddleware };
