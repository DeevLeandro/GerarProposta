// components/Header.js
// Topbar com logo, título e botões de ação

import React from 'react';
import { gerarPDF } from '../utils/gerarPDF';

function Header({ nomeCliente, onLimpar }) {
  const handleGerarPDF = async () => {
    await gerarPDF(nomeCliente);
  };

  return (
    <header className="topbar">
      {/* Marca */}
      <div className="topbar-brand">
         <img 
                src='/images/Logo.png' 
                alt='Logo Vieira'
                className="logo-images"
              />
        <div>
          <div className="topbar-title">Vieira Travel</div>
          <div className="topbar-subtitle">Gerar Proposta</div>
        </div>
      </div>

      {/* Ações */}
      <div className="topbar-actions">
        <button className="btn btn-outline" onClick={onLimpar} title="Limpar todos os campos">
          ↺ Limpar
        </button>
        <button className="btn btn-gold" onClick={handleGerarPDF} title="Baixar PDF da proposta">
          ⬇ Gerar PDF
        </button>
      </div>
    </header>
  );
}

export default Header;
