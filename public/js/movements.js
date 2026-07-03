// Comportamento da pagina de movimentacoes.
requireAuth();
renderSidebar('movimentacoes');
bindSidebarToggle();

/**
 * Registra entrada ou saida de estoque.
 * @param {SubmitEvent} event Evento de envio do formulario.
 * @returns {Promise<void>} Nao retorna valor.
 */
async function submitMovement(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const payload = {
    produto_id: form.produto_id.value,
    quantidade: Number(form.quantidade.value),
    preco_custo: form.preco_custo.value ? Number(form.preco_custo.value) : undefined,
    observacao: form.observacao.value
  };

  try {
    setButtonLoading(button, true);
    await apiRequest(`/movements/${form.tipo.value}`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    showToast('Movimentacao registrada.', 'success');
    form.reset();
    await loadHistory();
  } catch (error) {
    showToast(error.message, 'danger');
  } finally {
    setButtonLoading(button, false);
  }
}

/**
 * Monta uma linha do historico de movimentacoes.
 * @param {object} movement Movimentacao retornada pela API.
 * @returns {string} HTML da linha.
 */
function buildHistoryRow(movement) {
  const badge = movement.tipo === 'out' ? 'text-bg-danger' : 'text-bg-success';
  return `
    <tr>
      <td>${new Date(movement.created_at).toLocaleString('pt-BR')}</td>
      <td>${movement.produto_nome || movement.produto_id}</td>
      <td><span class="badge ${badge}">${movement.tipo}</span></td>
      <td>${Number(movement.quantidade).toLocaleString('pt-BR')}</td>
      <td>${movement.usuario_nome || '-'}</td>
    </tr>
  `;
}

/**
 * Carrega o historico recente de movimentacoes.
 * @returns {Promise<void>} Nao retorna valor.
 */
async function loadHistory() {
  const response = await apiRequest('/movements/history?page=1&limit=10');
  document.getElementById('history-body').innerHTML = response.data.length
    ? response.data.map(buildHistoryRow).join('')
    : '<tr><td colspan="5" class="text-center text-muted py-4">Nenhuma movimentacao encontrada.</td></tr>';
}

document.getElementById('movement-form').addEventListener('submit', submitMovement);
loadHistory().catch((error) => showToast(error.message, 'danger'));
