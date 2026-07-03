// Comportamento do formulario de produto.
requireAuth();
renderSidebar('produtos');
bindSidebarToggle();

const params = new URLSearchParams(window.location.search);
const productId = params.get('id');

/**
 * Preenche um select com opcoes da API.
 * @param {HTMLSelectElement} select Elemento select.
 * @param {Array<object>} items Itens com id e nome.
 * @returns {void} Nao retorna valor.
 */
function fillSelect(select, items) {
  select.innerHTML = '<option value="">Selecione</option>';
  items.forEach((item) => {
    const option = document.createElement('option');
    option.value = item.id;
    option.textContent = item.nome;
    select.appendChild(option);
  });
}

/**
 * Carrega categorias e fornecedores para os selects.
 * @returns {Promise<void>} Nao retorna valor.
 */
async function loadOptions() {
  const response = await apiRequest('/catalog/options');
  fillSelect(document.getElementById('categoria_id'), response.data.categories);
  fillSelect(document.getElementById('fornecedor_id'), response.data.suppliers);
}

/**
 * Carrega dados do produto em modo edicao.
 * @returns {Promise<void>} Nao retorna valor.
 */
async function loadProduct() {
  if (!productId) return;
  const response = await apiRequest(`/products/${productId}`);
  const product = response.data;
  Object.keys(product).forEach((key) => {
    const field = document.getElementById(key);
    if (field) field.value = product[key] || '';
  });
  document.getElementById('form-title').textContent = 'Editar produto';
}

/**
 * Envia o formulario para criacao ou atualizacao.
 * @param {SubmitEvent} event Evento de envio do formulario.
 * @returns {Promise<void>} Nao retorna valor.
 */
async function saveProduct(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const formData = new FormData(form);
  const path = productId ? `/products/${productId}` : '/products';
  const method = productId ? 'PUT' : 'POST';

  try {
    setButtonLoading(button, true);
    await apiRequest(path, { method, body: formData });
    showToast('Produto salvo com sucesso.', 'success');
    setTimeout(() => { window.location.href = '/pages/produtos.html'; }, 700);
  } catch (error) {
    showToast(error.message, 'danger');
  } finally {
    setButtonLoading(button, false);
  }
}

document.getElementById('product-form').addEventListener('submit', saveProduct);

/**
 * Inicializa o formulario respeitando a ordem dos dados auxiliares.
 * @returns {Promise<void>} Nao retorna valor.
 */
async function initProductForm() {
  await loadOptions();
  await loadProduct();
}

initProductForm().catch((error) => showToast(error.message, 'danger'));
