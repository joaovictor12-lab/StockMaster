const catalogService = require('../services/catalog.service');
const { asyncHandler } = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/response');

/**
 * Retorna listas auxiliares de categorias e fornecedores.
 * @param {import('express').Request} req Requisicao HTTP.
 * @param {import('express').Response} res Resposta HTTP.
 * @returns {Promise<import('express').Response>} Opcoes de catalogo.
 */
const getOptions = asyncHandler(async (req, res) => {
  const options = await catalogService.getCatalogOptions();
  return sendSuccess(res, 200, options);
});

module.exports = { getOptions };
