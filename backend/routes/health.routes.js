const { Router } = require('express');
const healthController = require('../controllers/health.controller');

const healthRoutes = Router();

healthRoutes.get('/', healthController.getHealth);

module.exports = { healthRoutes };
