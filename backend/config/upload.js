const path = require('path');
const crypto = require('crypto');
const multer = require('multer');
const { HttpError } = require('../utils/httpError');

const allowedExtensions = new Set(['.jpg', '.jpeg', '.png']);

const storage = multer.diskStorage({
  /**
   * Define o diretorio final dos arquivos de produtos.
   * @param {import('express').Request} req Requisicao HTTP atual.
   * @param {Express.Multer.File} file Arquivo recebido pelo Multer.
   * @param {(error: Error|null, destination: string) => void} callback Callback do Multer.
   * @returns {void} Nao retorna valor.
   */
  destination(req, file, callback) {
    callback(null, path.join(__dirname, '..', '..', 'uploads', 'products'));
  },
  /**
   * Gera o nome padronizado UUID-timestamp.extensao.
   * @param {import('express').Request} req Requisicao HTTP atual.
   * @param {Express.Multer.File} file Arquivo recebido pelo Multer.
   * @param {(error: Error|null, filename: string) => void} callback Callback do Multer.
   * @returns {void} Nao retorna valor.
   */
  filename(req, file, callback) {
    const extension = path.extname(file.originalname).toLowerCase();
    callback(null, `${crypto.randomUUID()}-${Date.now()}${extension}`);
  }
});

/**
 * Valida a extensao da imagem enviada.
 * @param {import('express').Request} req Requisicao HTTP atual.
 * @param {Express.Multer.File} file Arquivo recebido pelo Multer.
 * @param {(error: Error|null, acceptFile?: boolean) => void} callback Callback do Multer.
 * @returns {void} Nao retorna valor.
 */
function imageFileFilter(req, file, callback) {
  const extension = path.extname(file.originalname).toLowerCase();
  if (!allowedExtensions.has(extension)) {
    callback(new HttpError(400, 'Apenas imagens JPG, JPEG ou PNG sao permitidas.'));
    return;
  }
  callback(null, true);
}

const uploadProductImage = multer({
  storage,
  fileFilter: imageFileFilter,
  limits: { fileSize: 2 * 1024 * 1024 }
});

module.exports = { uploadProductImage };
