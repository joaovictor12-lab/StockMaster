const jwt = require('jsonwebtoken');
const { env } = require('../config/env');
const { HttpError } = require('../utils/httpError');

/**
 * Valida o token JWT enviado no cabecalho Authorization.
 * @param {import('express').Request} req Requisicao HTTP atual.
 * @param {import('express').Response} res Resposta HTTP.
 * @param {import('express').NextFunction} next Proximo middleware Express.
 * @returns {void} Encaminha a requisicao autenticada ou erro 401.
 */
function authMiddleware(req, res, next) {
  const authorization = req.headers.authorization || '';
  const [scheme, token] = authorization.split(' ');

  if (scheme !== 'Bearer' || !token) {
    next(new HttpError(401, 'Token de autenticacao nao informado.'));
    return;
  }

  try {
    req.user = jwt.verify(token, env.jwtSecret);
    next();
  } catch (error) {
    next(new HttpError(401, 'Token de autenticacao invalido ou expirado.'));
  }
}

module.exports = { authMiddleware };
