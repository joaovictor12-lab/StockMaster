const { body } = require('express-validator');

const loginValidator = [
  body('email').isEmail().withMessage('E-mail invalido.'),
  body('senha').isString().notEmpty().withMessage('Senha obrigatoria.')
];

const recoverValidator = [
  body('email').isEmail().withMessage('E-mail invalido.')
];

module.exports = { loginValidator, recoverValidator };
