const { HttpError } = require('../utils/httpError');

/**
 * Verifica se o usuario autenticado possui um dos cargos permitidos.
 * @param {Array<string>} allowedRoles Cargos autorizados para a rota.
 * @returns {Function} Middleware Express de autorizacao.
 */
function roleMiddleware(allowedRoles) {
  return (req, res, next) => {
    const role = req.user && req.user.cargo;
    if (!role || !allowedRoles.includes(role)) {
      next(new HttpError(403, 'Voce nao possui permissao para acessar este recurso.'));
      return;
    }
    next();
  };
}

module.exports = { roleMiddleware };
