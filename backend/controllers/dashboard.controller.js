const dashboardService = require('../services/dashboard.service');
const { asyncHandler } = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/response');

/**
 * Retorna metricas do dashboard.
 * @param {import('express').Request} req Requisicao HTTP.
 * @param {import('express').Response} res Resposta HTTP.
 * @returns {Promise<import('express').Response>} Metricas consolidadas.
 */
const getMetrics = asyncHandler(async (req, res) => {
  const metrics = await dashboardService.getMetrics();
  return sendSuccess(res, 200, metrics);
});

/**
 * Retorna dados de grafico do dashboard.
 * @param {import('express').Request} req Requisicao HTTP.
 * @param {import('express').Response} res Resposta HTTP.
 * @returns {Promise<import('express').Response>} Dados para Chart.js.
 */
const getChart = asyncHandler(async (req, res) => {
  const chart = await dashboardService.getChartData();
  return sendSuccess(res, 200, chart);
});

module.exports = { getMetrics, getChart };
