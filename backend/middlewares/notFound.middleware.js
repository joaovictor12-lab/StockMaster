/**
 * Retorna JSON 404 para rotas inexistentes.
 * @param {import('express').Request} req Requisicao HTTP atual.
 * @param {import('express').Response} res Resposta HTTP.
 * @returns {import('express').Response} Resposta JSON de rota nao encontrada.
 */
function notFoundMiddleware(req, res) {
  return res.status(404).json({
    success: false,
    message: 'Rota nao encontrada.'
  });
}

module.exports = { notFoundMiddleware };
