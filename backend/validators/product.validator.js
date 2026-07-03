const { body, param } = require('express-validator');

const productIdValidator = [
  param('id').isUUID().withMessage('ID de produto invalido.')
];

const productCreateValidator = [
  body('nome').isString().trim().notEmpty().withMessage('Nome do produto obrigatorio.'),
  body('codigo_barras').optional({ nullable: true, checkFalsy: true }).isString().trim(),
  body('categoria_id').optional({ nullable: true, checkFalsy: true }).isUUID().withMessage('Categoria invalida.'),
  body('fornecedor_id').optional({ nullable: true, checkFalsy: true }).isUUID().withMessage('Fornecedor invalido.'),
  body('quantidade_atual').optional().isFloat({ min: 0 }).withMessage('Quantidade atual deve ser positiva.'),
  body('estoque_minimo').optional().isFloat({ min: 0 }).withMessage('Estoque minimo deve ser positivo.'),
  body('preco_custo').optional().isFloat({ min: 0 }).withMessage('Preco de custo deve ser positivo.'),
  body('preco_venda').optional().isFloat({ min: 0 }).withMessage('Preco de venda deve ser positivo.')
];

const productUpdateValidator = [...productIdValidator, ...productCreateValidator];

module.exports = { productIdValidator, productCreateValidator, productUpdateValidator };
