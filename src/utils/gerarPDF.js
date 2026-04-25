// utils/gerarPDF.js
// Captura o componente PreviewProposta e gera PDF A4 fiel ao layout

/**
 * Gera e faz download de um PDF a partir do elemento de preview.
 * @param {string} nomeCliente – nome do cliente para nomear o arquivo
 */
export async function gerarPDF(nomeCliente) {
  // Aguarda html2pdf estar disponível via CDN (carregado no index.html)
  const html2pdf = window.html2pdf;
  if (!html2pdf) {
    alert('Biblioteca de PDF ainda não carregou. Aguarde e tente novamente.');
    return;
  }

  const elemento = document.getElementById('preview-proposta');
  if (!elemento) {
    alert('Preview não encontrado. Preencha os dados primeiro.');
    return;
  }

  // Nome do arquivo: proposta_nomecliente.pdf
  const nomeArquivo = `proposta_${(nomeCliente || 'cliente')
    .toLowerCase()
    .replace(/\s+/g, '_')
    .replace(/[^a-z0-9_]/g, '')}.pdf`;

  const opcoes = {
    margin:      [0, 0, 0, 0],
    filename:    nomeArquivo,
    image:       { type: 'jpeg', quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      logging: false,
      letterRendering: true,
    },
    jsPDF: {
      unit:        'mm',
      format:      'a4',
      orientation: 'portrait',
    },
    pagebreak: { mode: ['avoid-all', 'css'] },
  };

  try {
    await html2pdf().set(opcoes).from(elemento).save();
  } catch (err) {
    console.error('Erro ao gerar PDF:', err);
    alert('Ocorreu um erro ao gerar o PDF. Verifique o console.');
  }
}
