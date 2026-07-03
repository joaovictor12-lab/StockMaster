const { Router } = require('express');
const reportController = require('../controllers/report.controller');
const { authMiddleware } = require('../middlewares/auth.middleware');
const { roleMiddleware } = require('../middlewares/role.middleware');

const reportRoutes = Router();

reportRoutes.use(authMiddleware);
reportRoutes.use(roleMiddleware(['administrador', 'gerente']));
reportRoutes.get('/pdf', reportController.exportPdf);
reportRoutes.get('/excel', reportController.exportExcel);

module.exports = { reportRoutes };
