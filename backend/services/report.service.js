const PDFDocument = require('pdfkit');
const ExcelJS = require('exceljs');
const reportRepository = require('../repositories/report.repository');

/**
 * Converte um documento PDFKit em buffer.
 * @param {PDFKit.PDFDocument} document Documento PDF em construcao.
 * @returns {Promise<Buffer>} Buffer final do PDF.
 */
function pdfToBuffer(document) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    document.on('data', (chunk) => chunks.push(chunk));
    document.on('end', () => resolve(Buffer.concat(chunks)));
    document.on('error', reject);
    document.end();
  });
}

/**
 * Escreve uma tabela textual simples no PDF.
 * @param {PDFKit.PDFDocument} document Documento PDFKit.
 * @param {Array<object>} rows Linhas do relatorio.
 * @param {Array<string>} fields Campos exibidos.
 * @returns {void} Nao retorna valor.
 */
function writePdfRows(document, rows, fields) {
  rows.forEach((row) => {
    fields.forEach((field) => {
      document.fontSize(9).text(`${field}: ${row[field] ?? '-'}`);
    });
    document.moveDown(0.5);
  });
}

/**
 * Gera relatorio em PDF.
 * @param {string} type Tipo do relatorio.
 * @param {object} filters Filtros opcionais.
 * @returns {Promise<Buffer>} Arquivo PDF em buffer.
 */
async function generatePdf(type, filters) {
  const rows = type === 'movimentacoes'
    ? await reportRepository.listMovementReport(filters)
    : await reportRepository.listStockReport();
  const document = new PDFDocument({ margin: 36, size: 'A4' });
  const fields = type === 'movimentacoes'
    ? ['created_at', 'produto', 'usuario', 'tipo', 'quantidade', 'preco_custo', 'observacao']
    : ['nome', 'codigo_barras', 'categoria', 'fornecedor', 'quantidade_atual', 'estoque_minimo', 'preco_custo', 'valor_total', 'status'];

  document.fontSize(18).text('StockMaster Pro', { align: 'center' });
  document.fontSize(12).text(`Relatorio de ${type}`, { align: 'center' });
  document.moveDown();
  writePdfRows(document, rows, fields);

  return pdfToBuffer(document);
}

/**
 * Gera relatorio em planilha Excel.
 * @param {string} type Tipo do relatorio.
 * @param {object} filters Filtros opcionais.
 * @returns {Promise<Buffer>} Arquivo XLSX em buffer.
 */
async function generateExcel(type, filters) {
  const rows = type === 'movimentacoes'
    ? await reportRepository.listMovementReport(filters)
    : await reportRepository.listStockReport();
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet(type);
  const fields = rows.length ? Object.keys(rows[0]) : ['sem_dados'];

  worksheet.columns = fields.map((field) => ({
    header: field,
    key: field,
    width: Math.max(field.length + 4, 16)
  }));
  rows.forEach((row) => worksheet.addRow(row));

  return workbook.xlsx.writeBuffer();
}

module.exports = { generatePdf, generateExcel };
