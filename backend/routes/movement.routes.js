const { Router } = require('express');
const movementController = require('../controllers/movement.controller');
const { authMiddleware } = require('../middlewares/auth.middleware');
const { roleMiddleware } = require('../middlewares/role.middleware');
const { validateRequest } = require('../middlewares/validation.middleware');
const { movementValidator } = require('../validators/movement.validator');

const movementRoutes = Router();

movementRoutes.use(authMiddleware);
movementRoutes.post('/in', roleMiddleware(['administrador', 'gerente', 'funcionario']), movementValidator, validateRequest, movementController.registerIn);
movementRoutes.post('/out', roleMiddleware(['administrador', 'gerente', 'funcionario']), movementValidator, validateRequest, movementController.registerOut);
movementRoutes.get('/history', movementController.listHistory);

module.exports = { movementRoutes };
