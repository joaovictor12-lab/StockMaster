const movementRepository = require('../repositories/movement.repository');
const { HttpError } = require('../utils/httpError');
const { buildPaginationMeta } = require('../utils/pagination');

/**
 * Normaliza os dados de uma movimentacao de estoque.
 * @param {object} body Corpo da requisicao.
 * @param {string} type Tipo da movimentacao: in ou out.
 * @param {object|null} user Usuario autenticado.
 * @returns {object} Dados prontos para persistencia.
 */
function normalizeMovementPayload(body, type, user) {
  return {
    produto_id: body.produto_id,
    usuario_id: user ? user.id : null,
    tipo: type,
    quantidade: Number(body.quantidade),
    preco_custo: body.preco_custo ? Number(body.preco_custo) : null,
    observacao: body.observacao || null
  };
}

/**
 * Registra entrada ou saida de estoque validando saldo negativo.
 * @param {object} body Corpo da requisicao.
 * @param {string} type Tipo da movimentacao.
 * @param {object|null} user Usuario autenticado.
 * @returns {Promise<object>} Movimentacao registrada.
 */
async function registerMovement(body, type, user) {
  if (type === 'in' && body.preco_custo === undefined) {
    throw new HttpError(400, 'Preco de custo e obrigatorio em entradas de estoque.');
  }

  const movement = await movementRepository.createMovement(normalizeMovementPayload(body, type, user));
  if (!movement) {
    throw new HttpError(404, 'Produto nao encontrado.');
  }

  if (movement.insufficientStock) {
    throw new HttpError(400, `Saldo insuficiente. Saldo atual: ${movement.currentQuantity}.`);
  }

  return movement;
}

/**
 * Lista historico de movimentacoes com paginacao.
 * @param {object} pagination Dados de paginacao calculados.
 * @returns {Promise<object>} Movimentacoes e metadados.
 */
async function listHistory(pagination) {
  const [items, total] = await Promise.all([
    movementRepository.listHistory(pagination.limit, pagination.offset),
    movementRepository.countHistory()
  ]);

  return {
    items,
    meta: buildPaginationMeta(total, pagination.page, pagination.limit)
  };
}

module.exports = { registerMovement, listHistory };
