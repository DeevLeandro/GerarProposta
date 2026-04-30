// utils/gerarPDF.js
// Captura o componente PreviewProposta e gera PDF A4 fiel ao layout

/**
 * Converte URL do Google Drive para URL que funciona com CORS
 * @param {string} url - URL original do Google Drive
 * @returns {string} - URL convertida
 */
function convertGoogleDriveUrl(url) {
  if (!url) return url;
  
  // Extrai o ID do Google Drive
  const patterns = [
    /uc\?id=([a-zA-Z0-9_-]+)/,
    /file\/d\/([a-zA-Z0-9_-]+)/,
    /id=([a-zA-Z0-9_-]+)/
  ];
  
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      // Usa o formato que funciona melhor para CORS
      return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w500`;
    }
  }
  
  // Se for URL do Google Drive normal, tenta converter
  if (url.includes('drive.google.com')) {
    const id = url.split('/d/')[1]?.split('/')[0];
    if (id) {
      return `https://drive.google.com/thumbnail?id=${id}&sz=w500`;
    }
  }
  
  return url;
}

/**
 * Pré-carrega imagens para garantir que estejam no cache
 * @param {HTMLElement} element - Elemento que contém as imagens
 * @returns {Promise} - Promise que resolve quando todas imagens carregarem
 */
async function preloadImages(element) {
  const images = element.querySelectorAll('img');
  const promises = Array.from(images).map((img) => {
    return new Promise((resolve) => {
      if (img.complete && img.naturalHeight !== 0) {
        resolve();
      } else {
        img.addEventListener('load', () => resolve());
        img.addEventListener('error', () => {
          console.warn('Imagem não carregou:', img.src);
          resolve();
        });
        // Timeout para não travar
        setTimeout(resolve, 5000);
      }
    });
  });
  
  return Promise.all(promises);
}

/**
 * Gera e faz download de um PDF a partir do elemento de preview.
 * @param {string} nomeCliente – nome do cliente para nomear o arquivo
 * @param {Object} dados - Dados da proposta (opcional, para substituir logos)
 */
export async function gerarPDF(nomeCliente, dados = null) {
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

  // Mostra indicador de loading
  const loadingDiv = document.createElement('div');
  loadingDiv.innerHTML = `
    <div style="text-align: center;">
      <div style="font-size: 18px; margin-bottom: 10px;">📄 Gerando PDF...</div>
      <div style="font-size: 14px;">Aguarde um momento</div>
    </div>
  `;
  loadingDiv.style.position = 'fixed';
  loadingDiv.style.top = '50%';
  loadingDiv.style.left = '50%';
  loadingDiv.style.transform = 'translate(-50%, -50%)';
  loadingDiv.style.backgroundColor = 'rgba(0,0,0,0.8)';
  loadingDiv.style.color = '#fff';
  loadingDiv.style.padding = '30px';
  loadingDiv.style.borderRadius = '10px';
  loadingDiv.style.zIndex = '9999';
  loadingDiv.style.fontSize = '16px';
  loadingDiv.style.textAlign = 'center';
  loadingDiv.style.fontFamily = 'Arial, sans-serif';
  document.body.appendChild(loadingDiv);

  try {
    // Pré-carrega todas as imagens
    await preloadImages(elemento);
    
    // Converte URLs das imagens dentro do elemento
    const allImages = elemento.querySelectorAll('img');
    allImages.forEach(img => {
      const originalSrc = img.src;
      if (originalSrc && originalSrc.includes('drive.google.com')) {
        const newUrl = convertGoogleDriveUrl(originalSrc);
        if (newUrl !== originalSrc) {
          img.src = newUrl;
        }
        // Adiciona crossOrigin para tentar evitar problemas de CORS
        img.setAttribute('crossorigin', 'anonymous');
      }
    });

    // Aguarda as imagens serem atualizadas
    await new Promise(resolve => setTimeout(resolve, 500));
    await preloadImages(elemento);

    // Nome do arquivo: proposta_nomecliente.pdf
    const nomeArquivo = `proposta_${(nomeCliente || 'cliente')
      .toLowerCase()
      .replace(/\s+/g, '_')
      .replace(/[^a-z0-9_]/g, '')}.pdf`;

    const opcoes = {
      margin: [10, 10, 10, 10],
      filename: nomeArquivo,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: {
        scale: 3,
        useCORS: true,
        logging: false,
        letterRendering: true,
        allowTaint: false,
        backgroundColor: '#ffffff',
        onclone: (clonedDoc, element) => {
          // No clone, também converte as URLs das imagens
          const clonedImages = clonedDoc.querySelectorAll('img');
          clonedImages.forEach(img => {
            const originalSrc = img.src;
            if (originalSrc && originalSrc.includes('drive.google.com')) {
              const newUrl = convertGoogleDriveUrl(originalSrc);
              if (newUrl !== originalSrc) {
                img.src = newUrl;
              }
              img.setAttribute('crossorigin', 'anonymous');
            }
          });
        }
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait',
        compress: true,
        hotfixes: ['px_scaling']
      },
      pagebreak: { 
        mode: ['css', 'legacy'],
        before: '.page-break',
        after: '.page-break-after'
      }
    };

    // Gera o PDF
    await html2pdf().set(opcoes).from(elemento).save();
    
  } catch (err) {
    console.error('Erro ao gerar PDF:', err);
    alert('Ocorreu um erro ao gerar o PDF: ' + (err.message || 'Erro desconhecido'));
  } finally {
    // Remove loading indicator
    if (document.body.contains(loadingDiv)) {
      document.body.removeChild(loadingDiv);
    }
  }
}

/**
 * Gera e abre uma janela com o PDF para visualização prévia (sem download)
 * @param {string} nomeCliente – nome do cliente para nomear o arquivo
 * @param {Object} dados - Dados da proposta
 * @returns {Promise<void>}
 */
export async function visualizarPDF(nomeCliente, dados = null) {
  // Aguarda html2pdf estar disponível via CDN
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

  // Mostra indicador de loading
  const loadingDiv = document.createElement('div');
  loadingDiv.innerHTML = `
    <div style="text-align: center;">
      <div style="font-size: 18px; margin-bottom: 10px;">👁️ Gerando visualização...</div>
      <div style="font-size: 14px;">Aguarde um momento</div>
    </div>
  `;
  loadingDiv.style.position = 'fixed';
  loadingDiv.style.top = '50%';
  loadingDiv.style.left = '50%';
  loadingDiv.style.transform = 'translate(-50%, -50%)';
  loadingDiv.style.backgroundColor = 'rgba(0,0,0,0.8)';
  loadingDiv.style.color = '#fff';
  loadingDiv.style.padding = '30px';
  loadingDiv.style.borderRadius = '10px';
  loadingDiv.style.zIndex = '9999';
  loadingDiv.style.fontSize = '16px';
  loadingDiv.style.textAlign = 'center';
  loadingDiv.style.fontFamily = 'Arial, sans-serif';
  document.body.appendChild(loadingDiv);

  try {
    // Pré-carrega todas as imagens
    await preloadImages(elemento);
    
    // Converte URLs das imagens dentro do elemento
    const allImages = elemento.querySelectorAll('img');
    allImages.forEach(img => {
      const originalSrc = img.src;
      if (originalSrc && originalSrc.includes('drive.google.com')) {
        const newUrl = convertGoogleDriveUrl(originalSrc);
        if (newUrl !== originalSrc) {
          img.src = newUrl;
        }
        img.setAttribute('crossorigin', 'anonymous');
      }
    });

    await new Promise(resolve => setTimeout(resolve, 500));
    await preloadImages(elemento);

    const nomeArquivo = `proposta_${(nomeCliente || 'cliente')
      .toLowerCase()
      .replace(/\s+/g, '_')
      .replace(/[^a-z0-9_]/g, '')}.pdf`;

    const opcoes = {
      margin: [10, 10, 10, 10],
      filename: nomeArquivo,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: {
        scale: 3,
        useCORS: true,
        logging: false,
        letterRendering: true,
        allowTaint: false,
        backgroundColor: '#ffffff',
        onclone: (clonedDoc, element) => {
          const clonedImages = clonedDoc.querySelectorAll('img');
          clonedImages.forEach(img => {
            const originalSrc = img.src;
            if (originalSrc && originalSrc.includes('drive.google.com')) {
              const newUrl = convertGoogleDriveUrl(originalSrc);
              if (newUrl !== originalSrc) {
                img.src = newUrl;
              }
              img.setAttribute('crossorigin', 'anonymous');
            }
          });
        }
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait',
        compress: true,
        hotfixes: ['px_scaling']
      },
      pagebreak: { 
        mode: ['css', 'legacy'],
        before: '.page-break',
        after: '.page-break-after'
      }
    };

    // Gera o PDF como blob
    const pdfBlob = await html2pdf().set(opcoes).from(elemento).outputPdf('blob');
    
    // Cria URL do blob
    const blobUrl = URL.createObjectURL(pdfBlob);
    
    // Abre em nova aba
    const newWindow = window.open(blobUrl, '_blank');
    
    // Se não conseguiu abrir popup (bloqueado), mostra fallback
    if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
      // Cria um link para download temporário
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = nomeArquivo;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      alert('Popup bloqueado pelo navegador. O PDF foi baixado automaticamente.');
    }
    
    // Limpa a URL do blob após um tempo (para não acumular memória)
    setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 10000);
    
  } catch (err) {
    console.error('Erro ao visualizar PDF:', err);
    alert('Ocorreu um erro ao visualizar o PDF: ' + (err.message || 'Erro desconhecido'));
  } finally {
    if (document.body.contains(loadingDiv)) {
      document.body.removeChild(loadingDiv);
    }
  }
}

/**
 * Função alternativa usando html2canvas + jsPDF diretamente (fallback)
 * @param {string} nomeCliente 
 * @param {Object} dados 
 */
export async function gerarPDFFallback(nomeCliente, dados = null) {
  // Mostra indicador de loading
  const loadingDiv = document.createElement('div');
  loadingDiv.innerHTML = `
    <div style="text-align: center;">
      <div style="font-size: 18px; margin-bottom: 10px;">📄 Gerando PDF (modo alternativo)...</div>
      <div style="font-size: 14px;">Aguarde um momento</div>
    </div>
  `;
  loadingDiv.style.position = 'fixed';
  loadingDiv.style.top = '50%';
  loadingDiv.style.left = '50%';
  loadingDiv.style.transform = 'translate(-50%, -50%)';
  loadingDiv.style.backgroundColor = 'rgba(0,0,0,0.8)';
  loadingDiv.style.color = '#fff';
  loadingDiv.style.padding = '30px';
  loadingDiv.style.borderRadius = '10px';
  loadingDiv.style.zIndex = '9999';
  loadingDiv.style.fontSize = '16px';
  loadingDiv.style.textAlign = 'center';
  document.body.appendChild(loadingDiv);
  
  try {
    // Carrega as bibliotecas
    const html2canvas = (await import('html2canvas')).default;
    const jsPDF = (await import('jspdf')).default;
    
    const elemento = document.getElementById('preview-proposta');
    if (!elemento) {
      alert('Preview não encontrado.');
      return;
    }
    
    const nomeArquivo = `proposta_${(nomeCliente || 'cliente')
      .toLowerCase()
      .replace(/\s+/g, '_')
      .replace(/[^a-z0-9_]/g, '')}.pdf`;
    
    // Converte URLs das imagens
    const allImages = elemento.querySelectorAll('img');
    allImages.forEach(img => {
      if (img.src && img.src.includes('drive.google.com')) {
        const newUrl = convertGoogleDriveUrl(img.src);
        if (newUrl !== img.src) {
          img.src = newUrl;
        }
      }
    });
    
    // Aguarda imagens carregarem
    await preloadImages(elemento);
    
    const canvas = await html2canvas(elemento, {
      scale: 3,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });
    
    const imgData = canvas.toDataURL('image/jpeg', 1.0);
    const pdf = new jsPDF({
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait'
    });
    
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    
    let heightLeft = imgHeight;
    let position = 0;
    
    pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;
    
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }
    
    pdf.save(nomeArquivo);
  } catch (err) {
    console.error('Erro no fallback:', err);
    alert('Erro ao gerar PDF: ' + err.message);
  } finally {
    if (document.body.contains(loadingDiv)) {
      document.body.removeChild(loadingDiv);
    }
  }
}