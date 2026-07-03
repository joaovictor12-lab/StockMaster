const catalogRepository = require('../repositories/catalog.repository');

/**
 * Busca listas auxiliares para formularios do frontend.
 * @returns {Promise<object>} Categorias e fornecedores ativos.
 */
async function getCatalogOptions() {
  const [categories, suppliers] = await Promise.all([
    catalogRepository.listCategories(),
    catalogRepository.listSuppliers()
  ]);

  return { categories, suppliers };
}

module.exports = { getCatalogOptions };
