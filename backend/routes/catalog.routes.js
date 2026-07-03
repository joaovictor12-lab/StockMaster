const { Router } = require('express');
const catalogController = require('../controllers/catalog.controller');
const { authMiddleware } = require('../middlewares/auth.middleware');

const catalogRoutes = Router();

catalogRoutes.use(authMiddleware);
catalogRoutes.get('/options', catalogController.getOptions);

module.exports = { catalogRoutes };
