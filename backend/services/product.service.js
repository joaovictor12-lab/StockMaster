const productRepository = require('../repositories/product.repository');
const { HttpError } = require('../utils/httpError');
const { buildPaginationMeta } = require('../utils/pagination');

/**
 * Define status do produto conforme saldo e estoque minimo.
 * @param {number} quantity Quantidade atual do produto.
 * @param {number} minimum Estoque minimo configurado.
 * @returns {string} Status calculado do produto.
 */
function calculateProductStatus(quantity, minimum) {
  return Number(quantity) <= Number(minimum) ? 'baixo_estoque' : 'ativo';
}

/**
 * Normaliza payload de produto vindo da API.
 * @param {object} body Corpo da requisicao.
 * @param {string|null} imageUrl URL da imagem enviada.
 * @returns {object} Dados seguros para persistencia.
 */
function normalizeProductPayload(body, imageUrl = null) {
  const quantidadeAtual = Number(body.quantidade_atual || 0);
  const estoqueMinimo = Number(body.estoque_minimo || 0);

  return {
    categoria_id: body.categoria_id || null,
    fornecedor_id: body.fornecedor_id || null,
    nome: body.nome,
    descricao: body.descricao || null,
    codigo_barras: body.codigo_barras || null,
    sku: body.sku || null,
    imagem_url: imageUrl,
    quantidade_atual: quantidadeAtual,
    estoque_minimo: estoqueMinimo,
    preco_custo: Number(body.preco_custo || 0),
    preco_venda: Number(body.preco_venda || 0),
    status: calculateProductStatus(quantidadeAtual, estoqueMinimo)
  };
}

/**
 * Lista produtos com paginacao e filtros.
 * @param {object} filters Filtros recebidos por query string.
 * @param {object} pagination Dados de paginacao calculados.
 * @returns {Promise<object>} Produtos e metadados de paginacao.
 */
async function listProducts(filters, pagination) {
  const [items, total] = await Promise.all([
    productRepository.list(filters, pagination.limit, pagination.offset),
    productRepository.count(filters)
  ]);

  return {
    items,
    meta: buildPaginationMeta(total, pagination.page, pagination.limit)
  };
}

/**
 * Busca detalhes de um produto.
 * @param {string} id ID UUID do produto.
 * @returns {Promise<object>} Produto encontrado.
 */
async function getProductById(id) {
  const product = await productRepository.findById(id);
  if (!product) {
    throw new HttpError(404, 'Produto nao encontrado.');
  }
  return product;
}

/**
 * Cria produto aplicando regras de estoque minimo.
 * @param {object} body Corpo da requisicao.
 * @param {string|null} imageUrl URL da imagem enviada.
 * @returns {Promise<object>} Produto criado.
 */
async function createProduct(body, imageUrl = null) {
  const data = normalizeProductPayload(body, imageUrl);
  return productRepository.create(data);
}

/**
 * Atualiza produto existente.
 * @param {string} id ID UUID do produto.
 * @param {object} body Corpo da requisicao.
 * @param {string|null} imageUrl URL da imagem enviada.
 * @returns {Promise<object>} Produto atualizado.
 */
async function updateProduct(id, body, imageUrl = null) {
  const currentProduct = await getProductById(id);
  const data = normalizeProductPayload({ ...currentProduct, ...body }, imageUrl);
  const updatedProduct = await productRepository.update(id, data);

  if (!updatedProduct) {
    throw new HttpError(404, 'Produto nao encontrado.');
  }

  return updatedProduct;
}

/**
 * Desativa produto usando soft delete.
 * @param {string} id ID UUID do produto.
 * @returns {Promise<object>} Produto desativado.
 */
async function deleteProduct(id) {
  const deletedProduct = await productRepository.softDelete(id);
  if (!deletedProduct) {
    throw new HttpError(404, 'Produto nao encontrado.');
  }
  return deletedProduct;
}

module.exports = {
  listProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
