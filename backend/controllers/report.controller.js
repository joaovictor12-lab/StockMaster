const reportService = require('../services/report.service');
const { asyncHandler } = require('../utils/asyncHandler');

/**
 * Extrai filtros de relatorio da query string.
 * @param {import('express').Request} req Requisicao HTTP.
 * @returns {{type: string, filters: object}} Tipo e filtros do relatorio.
 */
function getReportParams(req) {
  return {
    type: req.query.type === 'movimentacoes' ? 'movimentacoes' : 'estoque',
    filters: {
      startDate: req.query.startDate || null,
      endDate: req.query.endDate || null
    }
  };
}

/**
 * Exporta relatorio em PDF.
 * @param {import('express').Request} req Requisicao HTTP.
 * @param {import('express').Response} res Resposta HTTP.
 * @returns {Promise<void>} Envia o arquivo PDF.
 */
const exportPdf = asyncHandler(async (req, res) => {
  const { type, filters } = getReportParams(req);
  const buffer = await reportService.generatePdf(type, filters);
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="stockmaster-${type}.pdf"`);
  res.send(buffer);
});

/**
 * Exporta relatorio em Excel.
 * @param {import('express').Request} req Requisicao HTTP.
 * @param {import('express').Response} res Resposta HTTP.
 * @returns {Promise<void>} Envia o arquivo XLSX.
 */
const exportExcel = asyncHandler(async (req, res) => {
  const { type, filters } = getReportParams(req);
  const buffer = await reportService.generateExcel(type, filters);
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', `attachment; filename="stockmaster-${type}.xlsx"`);
  res.send(buffer);
});

module.exports = { exportPdf, exportExcel };
