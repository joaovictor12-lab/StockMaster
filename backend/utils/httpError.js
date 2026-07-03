/**
 * Erro HTTP padronizado para respostas da API.
 */
class HttpError extends Error {
  /**
   * Cria um erro com status HTTP.
   * @param {number} statusCode Codigo de status HTTP.
   * @param {string} message Mensagem segura para o cliente.
   * @param {Array<object>} details Detalhes opcionais de validacao.
   */
  constructor(statusCode, message, details = []) {
    super(message);
    this.name = 'HttpError';
    this.statusCode = statusCode;
    this.details = details;
  }
}

module.exports = { HttpError };
