const movementService = require('../services/movement.service');
const { getPagination } = require('../utils/pagination');
const { asyncHandler } = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/response');

/**
 * Registra entrada de estoque.
 * @param {import('express').Request} req Requisicao HTTP.
 * @param {import('express').Response} res Resposta HTTP.
 * @returns {Promise<import('express').Response>} Movimentacao criada.
 */
const registerIn = asyncHandler(async (req, res) => {
  const movement = await movementService.registerMovement(req.body, 'in', req.user);
  return sendSuccess(res, 201, movement);
});

/**
 * Registra saida de estoque.
 * @param {import('express').Request} req Requisicao HTTP.
 * @param {import('express').Response} res Resposta HTTP.
 * @returns {Promise<import('express').Response>} Movimentacao criada.
 */
const registerOut = asyncHandler(async (req, res) => {
  const movement = await movementService.registerMovement(req.body, 'out', req.user);
  return sendSuccess(res, 201, movement);
});

/**
 * Lista historico de movimentacoes.
 * @param {import('express').Request} req Requisicao HTTP.
 * @param {import('express').Response} res Resposta HTTP.
 * @returns {Promise<import('express').Response>} Historico paginado.
 */
const listHistory = asyncHandler(async (req, res) => {
  const result = await movementService.listHistory(getPagination(req.query));
  return sendSuccess(res, 200, result.items, result.meta);
});

module.exports = { registerIn, registerOut, listHistory };
