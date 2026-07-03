// Comportamento da pagina de listagem de produtos.
requireAuth();
renderSidebar('produtos');
bindSidebarToggle();

let currentPage = 1;

/**
 * Monta uma linha da tabela de produtos.
 * @param {object} product Produto retornado pela API.
 * @returns {string} HTML da linha.
 */
function buildProductRow(product) {
  const image = product.imagem_url || '/assets/product-placeholder.svg';
  const statusClass = product.status === 'baixo_estoque' ? 'text-bg-danger' : 'text-bg-success';

  return `
    <tr>
      <td><img class="st-product-thumb" src="${image}" alt=""></td>
      <td>
        <strong>${product.nome}</strong>
        <div class="small text-muted">${product.codigo_barras || 'Sem codigo'}</div>
      </td>
      <td>${product.categoria_nome || '-'}</td>
      <td>${Number(product.quantidade_atual).toLocaleString('pt-BR')}</td>
      <td>${formatCurrency(product.preco_custo)}</td>
      <td><span class="badge ${statusClass}">${product.status}</span></td>
      <td class="st-table-actions">
        <a class="btn btn-sm btn-outline-primary" href="/pages/produto-form.html?id=${product.id}" title="Editar">
          <i class="bi bi-pencil"></i>
        </a>
        <button class="btn btn-sm btn-outline-danger" data-delete-id="${product.id}" title="Excluir">
          <i class="bi bi-trash"></i>
        </button>
      </td>
    </tr>
  `;
}

/**
 * Carrega produtos da API e atualiza a tabela.
 * @param {number} page Pagina solicitada.
 * @returns {Promise<void>} Nao retorna valor.
 */
async function loadProducts(page = 1) {
  const search = document.getElementById('search-input').value;
  const response = await apiRequest(`/products?page=${page}&limit=10&search=${encodeURIComponent(search)}`);
  const tbody = document.getElementById('products-body');
  currentPage = response.meta.page;
  tbody.innerHTML = response.data.length
    ? response.data.map(buildProductRow).join('')
    : '<tr><td colspan="7" class="text-center text-muted py-4">Nenhum produto encontrado.</td></tr>';
  document.getElementById('page-label').textContent = `Pagina ${response.meta.page} de ${response.meta.pages || 1}`;
  document.getElementById('prev-page').disabled = response.meta.page <= 1;
  document.getElementById('next-page').disabled = response.meta.page >= response.meta.pages;
}

/**
 * Solicita exclusao logica de um produto.
 * @param {string} id ID UUID do produto.
 * @returns {Promise<void>} Nao retorna valor.
 */
async function deleteProduct(id) {
  await apiRequest(`/products/${id}`, { method: 'DELETE' });
  showToast('Produto desativado com sucesso.', 'success');
  await loadProducts(currentPage);
}

document.getElementById('search-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  await loadProducts(1);
});

document.getElementById('prev-page').addEventListener('click', () => loadProducts(currentPage - 1));
document.getElementById('next-page').addEventListener('click', () => loadProducts(currentPage + 1));
document.getElementById('products-body').addEventListener('click', async (event) => {
  const button = event.target.closest('[data-delete-id]');
  if (!button) return;
  if (confirm('Deseja desativar este produto?')) {
    try {
      await deleteProduct(button.dataset.deleteId);
    } catch (error) {
      showToast(error.message, 'danger');
    }
  }
});

loadProducts().catch((error) => showToast(error.message, 'danger'));
