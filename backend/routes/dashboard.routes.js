const { Router } = require('express');
const dashboardController = require('../controllers/dashboard.controller');
const { authMiddleware } = require('../middlewares/auth.middleware');

const dashboardRoutes = Router();

dashboardRoutes.use(authMiddleware);
dashboardRoutes.get('/metrics', dashboardController.getMetrics);
dashboardRoutes.get('/chart', dashboardController.getChart);

module.exports = { dashboardRoutes };
