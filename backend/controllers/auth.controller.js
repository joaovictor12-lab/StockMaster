const authService = require('../services/auth.service');
const { asyncHandler } = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/response');

/**
 * Controla a rota de login.
 * @param {import('express').Request} req Requisicao HTTP com e-mail e senha.
 * @param {import('express').Response} res Resposta HTTP.
 * @returns {Promise<import('express').Response>} Resposta com token JWT.
 */
const login = asyncHandler(async (req, res) => {
  const data = await authService.login(req.body.email, req.body.senha);
  return sendSuccess(res, 200, data);
});

/**
 * Controla a rota de recuperacao de senha.
 * @param {import('express').Request} req Requisicao HTTP com e-mail.
 * @param {import('express').Response} res Resposta HTTP.
 * @returns {Promise<import('express').Response>} Resposta segura de solicitacao.
 */
const recover = asyncHandler(async (req, res) => {
  const data = await authService.recover(req.body.email);
  return sendSuccess(res, 200, data);
});

module.exports = { login, recover };
