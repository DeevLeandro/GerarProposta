// pages/Dashboard.js
// Página principal: orquestra Header + Form + Preview

import React, { useState, useCallback } from 'react';
import Header from '../components/Header';
import FormProposta from '../components/FormProposta';
import PreviewProposta from '../components/PreviewProposta';
import { PROPOSTA_INICIAL } from '../services/api';
import '../App.css';

function Dashboard() {
  // Estado central da proposta
  const [dados, setDados] = useState(PROPOSTA_INICIAL);

  // Atualiza dados em tempo real (passado ao formulário)
  const handleChange = useCallback((novosDados) => {
    setDados(novosDados);
  }, []);

  // Limpa todo o formulário
  const handleLimpar = () => {
    if (window.confirm('Deseja limpar todos os campos da proposta?')) {
      setDados({ ...PROPOSTA_INICIAL });
    }
  };

  return (
    <div className="app-layout">
      {/* Barra superior */}
      <Header nomeCliente={dados.nomeCliente} onLimpar={handleLimpar} />

      {/* Workspace dividido */}
      <main className="workspace">

        {/* ── Formulário (esquerda) ── */}
        <aside className="panel-form">
          <FormProposta dados={dados} onChange={handleChange} />
        </aside>

        {/* ── Preview (direita) ── */}
        <section className="panel-preview">
          <div className="panel-preview-label">Preview da Proposta</div>
          <PreviewProposta dados={dados} />
        </section>

      </main>
    </div>
  );
}

export default Dashboard;
