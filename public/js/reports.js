// Comportamento inicial da pagina de relatorios.
requireAuth();
renderSidebar('relatorios');
bindSidebarToggle();

/**
 * Baixa um arquivo retornado pela API autenticada.
 * @param {string} path Caminho do endpoint de relatorio.
 * @param {string} filename Nome local sugerido para o arquivo.
 * @returns {Promise<void>} Nao retorna valor.
 */
async function downloadReport(path, filename) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { Authorization: `Bearer ${getToken()}` }
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({ message: 'Falha ao exportar relatorio.' }));
    throw new Error(payload.message);
  }

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

/**
 * Processa cliques nos botoes de exportacao.
 * @param {MouseEvent} event Evento de clique no botao.
 * @returns {Promise<void>} Nao retorna valor.
 */
async function handleExportClick(event) {
  event.preventDefault();
  const button = event.currentTarget;
  const format = button.dataset.export;
  const type = document.getElementById('tipo_relatorio').value;
  const startDate = document.getElementById('data_inicio').value;
  const endDate = document.getElementById('data_fim').value;
  const params = new URLSearchParams({ type });

  if (startDate) params.set('startDate', startDate);
  if (endDate) params.set('endDate', endDate);

  try {
    setButtonLoading(button, true);
    await downloadReport(`/reports/${format}?${params.toString()}`, `stockmaster-${type}.${format === 'excel' ? 'xlsx' : 'pdf'}`);
    showToast('Relatorio gerado com sucesso.', 'success');
  } catch (error) {
    showToast(error.message, 'danger');
  } finally {
    setButtonLoading(button, false);
  }
}

document.querySelectorAll('[data-export]').forEach((button) => {
  button.addEventListener('click', handleExportClick);
});
