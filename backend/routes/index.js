const { Router } = require('express');
const { authRoutes } = require('./auth.routes');
const { dashboardRoutes } = require('./dashboard.routes');
const { productRoutes } = require('./product.routes');
const { movementRoutes } = require('./movement.routes');
const { catalogRoutes } = require('./catalog.routes');
const { reportRoutes } = require('./report.routes');
const { healthRoutes } = require('./health.routes');

const apiRoutes = Router();

apiRoutes.use('/auth', authRoutes);
apiRoutes.use('/health', healthRoutes);
apiRoutes.use('/dashboard', dashboardRoutes);
apiRoutes.use('/products', productRoutes);
apiRoutes.use('/movements', movementRoutes);
apiRoutes.use('/catalog', catalogRoutes);
apiRoutes.use('/reports', reportRoutes);

module.exports = { apiRoutes };
