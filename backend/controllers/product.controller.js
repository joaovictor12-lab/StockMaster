const productService = require('../services/product.service');
const { getPagination } = require('../utils/pagination');
const { asyncHandler } = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/response');

/**
 * Lista produtos com paginacao e busca.
 * @param {import('express').Request} req Requisicao HTTP.
 * @param {import('express').Response} res Resposta HTTP.
 * @returns {Promise<import('express').Response>} Lista de produtos.
 */
const listProducts = asyncHandler(async (req, res) => {
  const pagination = getPagination(req.query);
  const result = await productService.listProducts(
    { search: req.query.search, status: req.query.status },
    pagination
  );
  return sendSuccess(res, 200, result.items, result.meta);
});

/**
 * Retorna detalhes de um produto.
 * @param {import('express').Request} req Requisicao HTTP com ID.
 * @param {import('express').Response} res Resposta HTTP.
 * @returns {Promise<import('express').Response>} Produto encontrado.
 */
const getProductById = asyncHandler(async (req, res) => {
  const product = await productService.getProductById(req.params.id);
  return sendSuccess(res, 200, product);
});

/**
 * Cria um produto.
 * @param {import('express').Request} req Requisicao HTTP com dados do produto.
 * @param {import('express').Response} res Resposta HTTP.
 * @returns {Promise<import('express').Response>} Produto criado.
 */
const createProduct = asyncHandler(async (req, res) => {
  const imageUrl = req.file ? `/uploads/products/${req.file.filename}` : null;
  const product = await productService.createProduct(req.body, imageUrl);
  return sendSuccess(res, 201, product);
});

/**
 * Atualiza um produto.
 * @param {import('express').Request} req Requisicao HTTP com ID e dados.
 * @param {import('express').Response} res Resposta HTTP.
 * @returns {Promise<import('express').Response>} Produto atualizado.
 */
const updateProduct = asyncHandler(async (req, res) => {
  const imageUrl = req.file ? `/uploads/products/${req.file.filename}` : null;
  const product = await productService.updateProduct(req.params.id, req.body, imageUrl);
  return sendSuccess(res, 200, product);
});

/**
 * Desativa um produto por soft delete.
 * @param {import('express').Request} req Requisicao HTTP com ID.
 * @param {import('express').Response} res Resposta HTTP.
 * @returns {Promise<import('express').Response>} Produto desativado.
 */
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await productService.deleteProduct(req.params.id);
  return sendSuccess(res, 200, product);
});

module.exports = {
  listProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
