/**
 * Encapsula controladores assincronos e envia erros ao middleware global.
 * @param {Function} handler Funcao controladora assincrona.
 * @returns {Function} Middleware Express com tratamento de rejeicoes.
 */
function asyncHandler(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}

module.exports = { asyncHandler };
