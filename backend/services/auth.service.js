const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { env } = require('../config/env');
const userRepository = require('../repositories/user.repository');
const { HttpError } = require('../utils/httpError');

/**
 * Autentica um usuario e gera token JWT.
 * @param {string} email E-mail informado pelo usuario.
 * @param {string} senha Senha em texto puro recebida no login.
 * @returns {Promise<object>} Dados publicos do usuario e token JWT.
 */
async function login(email, senha) {
  const user = await userRepository.findActiveByEmail(email);
  if (!user) {
    throw new HttpError(401, 'Credenciais invalidas.');
  }

  const passwordMatches = await bcrypt.compare(senha, user.senha_hash);
  if (!passwordMatches) {
    throw new HttpError(401, 'Credenciais invalidas.');
  }

  const token = jwt.sign(
    { id: user.id, nome: user.nome, email: user.email, cargo: user.cargo },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );

  return {
    token,
    user: {
      id: user.id,
      nome: user.nome,
      email: user.email,
      cargo: user.cargo
    }
  };
}

/**
 * Registra uma solicitacao de recuperacao de senha.
 * @param {string} email E-mail informado pelo usuario.
 * @returns {Promise<object>} Mensagem segura sem expor existencia do e-mail.
 */
async function recover(email) {
  return {
    email,
    message: 'Se o e-mail estiver cadastrado, as instrucoes de recuperacao serao enviadas.'
  };
}

module.exports = { login, recover };
