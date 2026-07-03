const { Router } = require('express');
const productController = require('../controllers/product.controller');
const { authMiddleware } = require('../middlewares/auth.middleware');
const { roleMiddleware } = require('../middlewares/role.middleware');
const { validateRequest } = require('../middlewares/validation.middleware');
const { uploadProductImage } = require('../config/upload');
const {
  productIdValidator,
  productCreateValidator,
  productUpdateValidator
} = require('../validators/product.validator');

const productRoutes = Router();

productRoutes.use(authMiddleware);
productRoutes.get('/', productController.listProducts);
productRoutes.get('/:id', productIdValidator, validateRequest, productController.getProductById);
productRoutes.post(
  '/',
  roleMiddleware(['administrador', 'gerente']),
  uploadProductImage.single('imagem'),
  productCreateValidator,
  validateRequest,
  productController.createProduct
);
productRoutes.put(
  '/:id',
  roleMiddleware(['administrador', 'gerente']),
  uploadProductImage.single('imagem'),
  productUpdateValidator,
  validateRequest,
  productController.updateProduct
);
productRoutes.delete(
  '/:id',
  roleMiddleware(['administrador']),
  productIdValidator,
  validateRequest,
  productController.deleteProduct
);

module.exports = { productRoutes };
