// components/FormProposta.js
// Formulário completo com todos os campos editáveis da proposta

import React from 'react';
import {
  COMPANHIAS_AEREAS,
  REGIMES_HOTEL,
  FORMAS_PAGAMENTO,
  CABINES,
} from '../services/api';
import './FormProposta.css';

function FormProposta({ dados, onChange }) {
  // ── Atualiza campo simples ──────────────────────────────
  const set = (campo, valor) => onChange({ ...dados, [campo]: valor });

  // ── Função para alternar os marcadores de inclusão ─────
  const toggleInclusao = (tipo) => {
    if (tipo === 'voo') {
      set('incluiVoo', !dados.incluiVoo);
    } else if (tipo === 'hotel') {
      set('incluiHotel', !dados.incluiHotel);
    }
  };

  // ── Funções de voo ──────────────────────────────────────
  const setVoo = (id, campo, valor) => {
    onChange({
      ...dados,
      voos: dados.voos.map((v) =>
        v.id === id ? { ...v, [campo]: valor } : v
      ),
    });
  };

  const adicionarVoo = () => {
    const novoId = Math.max(...dados.voos.map((v) => v.id), 0) + 1;
    onChange({
      ...dados,
      voos: [
        ...dados.voos,
        {
          id: novoId,
          companhia: 'emirates',
          numeroVoo: '',
          horarioPartida: '',
          dataPartida: '',
          horarioChegada: '',
          dataChegada: '',
          origem: '',
          destino: '',
          cabine: 'BUSINESS',
          duracao: '',
        },
      ],
    });
  };

  const removerVoo = (id) => {
    if (dados.voos.length === 1) return;
    onChange({ ...dados, voos: dados.voos.filter((v) => v.id !== id) });
  };

  // ── Funções de hotel ──────────────────────────────────────
  const setHotel = (id, campo, valor) => {
    onChange({
      ...dados,
      hoteis: dados.hoteis.map((h) =>
        h.id === id ? { ...h, [campo]: valor } : h
      ),
    });
  };

  const adicionarHotel = () => {
    const novoId = Math.max(...dados.hoteis.map((h) => h.id), 0) + 1;
    onChange({
      ...dados,
      hoteis: [
        ...dados.hoteis,
        {
          id: novoId,
          nomeHotel: '',
          tipoQuarto: '',
          regime: 'Café da manhã incluso',
          checkIn: '',
          checkOut: '',
          valorHotel: '',
        },
      ],
    });
  };

  const removerHotel = (id) => {
    if (dados.hoteis.length === 1) return;
    onChange({ ...dados, hoteis: dados.hoteis.filter((h) => h.id !== id) });
  };

  // ── Render ──────────────────────────────────────────────
  return (
    <div className="form-container">

      {/* ── SEÇÃO: Tipo de Cotação (NOVO) ── */}
      <section className="form-section">
        <h3 className="section-title">
          <span className="section-icon">📋</span> Tipo de Cotação
        </h3>
        <div className="toggle-group">
          <label className="toggle-item">
            <input
              type="checkbox"
              checked={dados.incluiVoo}
              onChange={() => toggleInclusao('voo')}
            />
            <span className="toggle-label">✈️ Incluir Voo</span>
          </label>
          <label className="toggle-item">
            <input
              type="checkbox"
              checked={dados.incluiHotel}
              onChange={() => toggleInclusao('hotel')}
            />
            <span className="toggle-label">🏨 Incluir Hospedagem</span>
          </label>
        </div>
        <div className="toggle-hint">
          {!dados.incluiVoo && !dados.incluiHotel && (
            <span className="hint-warning">⚠️ Selecione pelo menos um serviço para gerar a cotação</span>
          )}
          {(!dados.incluiHotel && !dados.incluiVoo) === false && dados.incluiHotel === false && (
            <span className="hint-info">💡 Dica: Você pode gerar cotações apenas de voo ou apenas de hospedagem</span>
          )}
        </div>
      </section>

      {/* ── SEÇÃO: Dados do Cliente ── */}
      <section className="form-section">
        <h3 className="section-title">
          <span className="section-icon">👤</span> Dados do Cliente
        </h3>

        <div className="field-group">
          <label>Nome do Cliente *</label>
          <input
            type="text"
            placeholder="Ex: RONY UEMURA"
            value={dados.nomeCliente}
            onChange={(e) => set('nomeCliente', e.target.value.toUpperCase())}
          />
        </div>

        <div className="field-row">
          <div className="field-group">
            <label>Telefone</label>
            <input
              type="text"
              placeholder="(47) 9 9999-9999"
              value={dados.telefone}
              onChange={(e) => set('telefone', e.target.value)}
            />
          </div>
          <div className="field-group">
            <label>CPF</label>
            <input
              type="text"
              placeholder="000.000.000-00"
              value={dados.cpf}
              onChange={(e) => set('cpf', e.target.value)}
            />
          </div>
        </div>

        <div className="field-group">
          <label>E-mail</label>
          <input
            type="email"
            placeholder="cliente@email.com"
            value={dados.email}
            onChange={(e) => set('email', e.target.value)}
          />
        </div>
      </section>

      {/* ── SEÇÃO: Dados da Viagem ── */}
      <section className="form-section">
        <h3 className="section-title">
          <span className="section-icon">✈️</span> Dados da Viagem
        </h3>

        <div className="field-row">
          <div className="field-group">
            <label>Origem *</label>
            <input
              type="text"
              placeholder='"GRU" - Sao Paulo'
              value={dados.origem}
              onChange={(e) => set('origem', e.target.value)}
            />
          </div>
          <div className="field-group">
            <label>Destino *</label>
            <input
              type="text"
              placeholder='"NRT" - Tokyo'
              value={dados.destino}
              onChange={(e) => set('destino', e.target.value)}
            />
          </div>
        </div>

        <div className="field-row">
          <div className="field-group">
            <label>Data de Ida</label>
            <input
              type="date"
              value={dados.dataIda}
              onChange={(e) => set('dataIda', e.target.value)}
            />
          </div>
          <div className="field-group">
            <label>Data de Volta</label>
            <input
              type="date"
              value={dados.dataVolta}
              onChange={(e) => set('dataVolta', e.target.value)}
            />
          </div>
        </div>

        <div className="field-group field-small">
          <label>Quantidade de Passageiros</label>
          <input
            type="number"
            min="1"
            max="50"
            value={dados.quantidadePassageiros}
            onChange={(e) => set('quantidadePassageiros', e.target.value)}
          />
        </div>
      </section>

      {/* ── SEÇÃO: Hospedagem (Múltiplos Hotéis) - Só mostra se incluiHotel = true ── */}
      {dados.incluiHotel && (
        <section className="form-section">
          <h3 className="section-title">
            <span className="section-icon">🏨</span> Hospedagem
          </h3>

          {dados.hoteis.map((hotel, idx) => (
            <div key={hotel.id} className="hotel-card">
              <div className="hotel-card-header">
                <span className="hotel-numero">Hotel #{idx + 1}</span>
                {dados.hoteis.length > 1 && (
                  <button
                    className="btn-remover-hotel"
                    onClick={() => removerHotel(hotel.id)}
                    title="Remover este hotel"
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="field-group">
                <label>Nome do Hotel</label>
                <input
                  type="text"
                  placeholder="Ex: Hotel Okura Tokyo"
                  value={hotel.nomeHotel}
                  onChange={(e) => setHotel(hotel.id, 'nomeHotel', e.target.value)}
                />
              </div>

              <div className="field-row">
                <div className="field-group">
                  <label>Tipo de Quarto</label>
                  <input
                    type="text"
                    placeholder="Ex: Deluxe Double"
                    value={hotel.tipoQuarto}
                    onChange={(e) => setHotel(hotel.id, 'tipoQuarto', e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label>Regime</label>
                  <select
                    value={hotel.regime}
                    onChange={(e) => setHotel(hotel.id, 'regime', e.target.value)}
                  >
                    {REGIMES_HOTEL.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field-row">
                <div className="field-group">
                  <label>Check-in</label>
                  <input
                    type="date"
                    value={hotel.checkIn}
                    onChange={(e) => setHotel(hotel.id, 'checkIn', e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label>Check-out</label>
                  <input
                    type="date"
                    value={hotel.checkOut}
                    onChange={(e) => setHotel(hotel.id, 'checkOut', e.target.value)}
                  />
                </div>
              </div>

              <div className="field-group">
                <label>Valor da Hospedagem (R$)</label>
                <input
                  type="text"
                  placeholder="5.000,00"
                  value={hotel.valorHotel}
                  onChange={(e) => setHotel(hotel.id, 'valorHotel', e.target.value)}
                />
              </div>
            </div>
          ))}

          <button className="btn-add-hotel" onClick={adicionarHotel}>
            + Adicionar Hotel
          </button>
        </section>
      )}

      {/* ── SEÇÃO: Voos - Só mostra se incluiVoo = true ── */}
      {dados.incluiVoo && (
        <section className="form-section">
          <h3 className="section-title">
            <span className="section-icon">🛫</span> Voos
          </h3>

          {dados.voos.map((voo, idx) => (
            <div key={voo.id} className="voo-card">
              <div className="voo-card-header">
                <span className="voo-numero">Voo #{idx + 1}</span>
                {dados.voos.length > 1 && (
                  <button
                    className="btn-remover-voo"
                    onClick={() => removerVoo(voo.id)}
                    title="Remover este voo"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Companhia e número */}
              <div className="field-row">
                <div className="field-group">
                  <label>Companhia Aérea</label>
                  <select
                    value={voo.companhia}
                    onChange={(e) => setVoo(voo.id, 'companhia', e.target.value)}
                  >
                    {COMPANHIAS_AEREAS.map((c) => (
                      <option key={c.id} value={c.id}>{c.nome}</option>
                    ))}
                  </select>
                </div>
                <div className="field-group field-small">
                  <label>Nº Voo</label>
                  <input
                    type="text"
                    placeholder="262"
                    value={voo.numeroVoo}
                    onChange={(e) => setVoo(voo.id, 'numeroVoo', e.target.value)}
                  />
                </div>
              </div>

              {/* Partida */}
              <div className="field-row">
                <div className="field-group">
                  <label>Partida – Hora</label>
                  <input
                    type="time"
                    value={voo.horarioPartida}
                    onChange={(e) => setVoo(voo.id, 'horarioPartida', e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label>Partida – Data</label>
                  <input
                    type="date"
                    value={voo.dataPartida}
                    onChange={(e) => setVoo(voo.id, 'dataPartida', e.target.value)}
                  />
                </div>
              </div>

              {/* Chegada */}
              <div className="field-row">
                <div className="field-group">
                  <label>Chegada – Hora</label>
                  <input
                    type="time"
                    value={voo.horarioChegada}
                    onChange={(e) => setVoo(voo.id, 'horarioChegada', e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label>Chegada – Data</label>
                  <input
                    type="date"
                    value={voo.dataChegada}
                    onChange={(e) => setVoo(voo.id, 'dataChegada', e.target.value)}
                  />
                </div>
              </div>

              {/* Rota, cabine, duração */}
              <div className="field-row">
                <div className="field-group">
                  <label>Origem</label>
                  <input
                    type="text"
                    placeholder="GRU – SÃO PAULO"
                    value={voo.origem}
                    onChange={(e) => setVoo(voo.id, 'origem', e.target.value.toUpperCase())}
                  />
                </div>
                <div className="field-group">
                  <label>Destino</label>
                  <input
                    type="text"
                    placeholder="DXB-DUBAI"
                    value={voo.destino}
                    onChange={(e) => setVoo(voo.id, 'destino', e.target.value.toUpperCase())}
                  />
                </div>
              </div>

              <div className="field-row">
                <div className="field-group">
                  <label>Cabine</label>
                  <select
                    value={voo.cabine}
                    onChange={(e) => setVoo(voo.id, 'cabine', e.target.value)}
                  >
                    {CABINES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="field-group">
                  <label>Duração (ex: 14:25)</label>
                  <input
                    type="text"
                    placeholder="14:25"
                    value={voo.duracao}
                    onChange={(e) => setVoo(voo.id, 'duracao', e.target.value)}
                  />
                </div>
              </div>
            </div>
          ))}

          <button className="btn-add-voo" onClick={adicionarVoo}>
            + Adicionar Voo
          </button>
        </section>
      )}

      {/* ── SEÇÃO: Valores ── */}
      <section className="form-section">
        <h3 className="section-title">
          <span className="section-icon">💰</span> Valores
        </h3>

        <div className="field-row">
          <div className="field-group">
            <label>Valor por Passageiro (R$)</label>
            <input
              type="text"
              placeholder="26.934,65"
              value={dados.valorPorPassageiro}
              onChange={(e) => set('valorPorPassageiro', e.target.value)}
            />
          </div>
          <div className="field-group">
            <label>Valor Total (R$)</label>
            <input
              type="text"
              placeholder="53.869,30"
              value={dados.valorTotal}
              onChange={(e) => set('valorTotal', e.target.value)}
            />
          </div>
        </div>

        <div className="field-group">
          <label>Forma de Pagamento</label>
          <select
            value={dados.formaPagamento}
            onChange={(e) => set('formaPagamento', e.target.value)}
          >
            {FORMAS_PAGAMENTO.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label>Parcelamento</label>
          <input
            type="text"
            placeholder="À vista ou 3x 5x 9x s/juros"
            value={dados.parcelamento}
            onChange={(e) => set('parcelamento', e.target.value)}
          />
        </div>

        <div className="field-group">
          <label>Franquia de Bagagem</label>
          <input
            type="text"
            placeholder="1 bagagem de mão 10kg + 2 despachadas 23kg"
            value={dados.franquiaBagagem}
            onChange={(e) => set('franquiaBagagem', e.target.value)}
          />
        </div>

        <div className="field-group">
          <label>Taxas / Observações Financeiras</label>
          <input
            type="text"
            placeholder="Ex: Taxas já inclusas no valor"
            value={dados.taxas}
            onChange={(e) => set('taxas', e.target.value)}
          />
        </div>
      </section>

      {/* ── SEÇÃO: Observações ── */}
      <section className="form-section">
        <h3 className="section-title">
          <span className="section-icon">📝</span> Observações Gerais
        </h3>
        <div className="field-group">
          <label>Texto livre</label>
          <textarea
            rows={5}
            placeholder="Informações adicionais, benefícios, notas especiais..."
            value={dados.observacoes}
            onChange={(e) => set('observacoes', e.target.value)}
          />
        </div>
      </section>

    </div>
  );
}

export default FormProposta;