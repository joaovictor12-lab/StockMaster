const { body } = require('express-validator');

const movementValidator = [
  body('produto_id').isUUID().withMessage('Produto invalido.'),
  body('quantidade').isFloat({ min: 0.001 }).withMessage('Quantidade deve ser maior que zero.'),
  body('preco_custo').optional({ nullable: true, checkFalsy: true }).isFloat({ min: 0 }).withMessage('Preco de custo deve ser positivo.'),
  body('observacao').optional({ nullable: true, checkFalsy: true }).isString().trim()
];

module.exports = { movementValidator };
