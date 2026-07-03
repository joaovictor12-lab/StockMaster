const { Router } = require('express');
const authController = require('../controllers/auth.controller');
const { loginValidator, recoverValidator } = require('../validators/auth.validator');
const { validateRequest } = require('../middlewares/validation.middleware');

const authRoutes = Router();

authRoutes.post('/login', loginValidator, validateRequest, authController.login);
authRoutes.post('/recover', recoverValidator, validateRequest, authController.recover);

module.exports = { authRoutes };
