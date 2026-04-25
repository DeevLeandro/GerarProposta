// components/PreviewProposta.js
// Preview visual fiel ao PDF modelo da Vieira Travel

import React from 'react';
import { COMPANHIAS_AEREAS } from '../services/api';
import './PreviewProposta.css';

// ── Helpers ────────────────────────────────────────────────

function formatarData(isoDate) {
  if (!isoDate) return '–';
  const [y, m, d] = isoDate.split('-');
  return `${d}/${m}/${y}`;
}

function nomeCompanhia(id) {
  const c = COMPANHIAS_AEREAS.find((x) => x.id === id);
  return c ? c.nome : id;
}

// SVG inline de logo para companhias (fallback visual)
function LogoCompanhia({ id }) {
  const siglaMap = {
    emirates:  { sigla: 'EK', bg: '#CC0000', text: '#FFF' },
    latam:     { sigla: 'LA', bg: '#D4002A', text: '#FFF' },
    gol:       { sigla: 'G3', bg: '#FF6600', text: '#FFF' },
    azul:      { sigla: 'AD', bg: '#004B93', text: '#FFF' },
    american:  { sigla: 'AA', bg: '#0078D2', text: '#FFF' },
    united:    { sigla: 'UA', bg: '#003087', text: '#FFF' },
    lufthansa: { sigla: 'LH', bg: '#05164D', text: '#FFCD00' },
    tap:       { sigla: 'TP', bg: '#006737', text: '#FFF' },
    airfrance: { sigla: 'AF', bg: '#002157', text: '#FFF' },
    klm:       { sigla: 'KL', bg: '#009FDF', text: '#FFF' },
    qatar:     { sigla: 'QR', bg: '#5C0632', text: '#FFF' },
    turkish:   { sigla: 'TK', bg: '#C8102E', text: '#FFF' },
  };
  const info = siglaMap[id] || { sigla: id?.toUpperCase()?.slice(0, 2) || '??', bg: '#444', text: '#fff' };

  return (
    <div className="logo-companhia" style={{ background: info.bg, color: info.text }}>
      {info.sigla}
      <span className="logo-nome">{nomeCompanhia(id)}</span>
    </div>
  );
}

// ── Componente principal ───────────────────────────────────
function PreviewProposta({ dados }) {
  const hoje = new Date().toLocaleDateString('pt-BR');

  return (
    <div id="preview-proposta" className="proposta-a4">

      {/* ════════ CABEÇALHO ════════ */}
      <div className="prop-header">
        {/* Logo + dados da empresa */}
        <div className="prop-empresa">
          <div className="prop-logo-v">
            <img 
                src='/images/Logo.png' 
                alt='Logo Vieira'
                className="logo-image"
              />
            <div className="logo-v-text">
              <span className="logo-brand">VIEIRA TRAVEL</span>
              <span className="logo-slogan">QUIET LUXURY TRAVEL</span>
            </div>
          </div>
          <div className="prop-empresa-info">
            <div>CNPJ: 55.664.021/0001-01</div>
            <div>(47) 9 9615-0436</div>
            <div>RUA 2380 Nº 89 - Centro</div>
            <div><strong>BALNEÁRIO CAMBORIÚ/SC</strong></div>
          </div>
        </div>

        {/* Dados do cliente */}
        <div className="prop-cliente-box">
          <table className="prop-cliente-table">
            <tbody>
              <tr>
                <td className="prop-label-cell">Cliente:</td>
                <td className="prop-value-cell">{dados.nomeCliente || '–'}</td>
                <td className="prop-date-cell">{hoje}</td>
              </tr>
              <tr>
                <td className="prop-label-cell">CPF:</td>
                <td className="prop-value-cell">{dados.cpf || ''}</td>
                <td></td>
              </tr>
              {dados.telefone && (
                <tr>
                  <td className="prop-label-cell">Tel:</td>
                  <td className="prop-value-cell">{dados.telefone}</td>
                  <td></td>
                </tr>
              )}
              {dados.email && (
                <tr>
                  <td className="prop-label-cell">E-mail:</td>
                  <td className="prop-value-cell">{dados.email}</td>
                  <td></td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slogan */}
      <div className="prop-divider"></div>

      {/* ════════ ROTA E DATAS ════════ */}
      <table className="prop-rota-table">
        <tbody>
          <tr>
            <td className="rota-label">Origem</td>
            <td className="rota-value">{dados.origem || '–'}</td>
            <td className="rota-label">Destino</td>
            <td className="rota-value">{dados.destino || '–'}</td>
          </tr>
          <tr>
            <td className="rota-label">Ida</td>
            <td className="rota-value">{formatarData(dados.dataIda)}</td>
            <td className="rota-label">Volta</td>
            <td className="rota-value">{formatarData(dados.dataVolta)}</td>
          </tr>
        </tbody>
      </table>

      {/* ════════ TABELA DE VOOS ════════ */}
      {dados.voos.length > 0 && (
        <table className="prop-voos-table">
          <thead>
            <tr>
              <th>Companhia</th>
              <th>Voo</th>
              <th>Ida</th>
              <th>Chegada</th>
              <th>Duração</th>
              <th>Origem</th>
              <th>Destino</th>
              <th>Cabine</th>
            </tr>
          </thead>
          <tbody>
            {dados.voos.map((voo) => (
              <tr key={voo.id}>
                <td className="td-companhia">
                  <LogoCompanhia id={voo.companhia} />
                </td>
                <td className="td-center">{voo.numeroVoo || '–'}</td>
                <td className="td-center">
                  <div>{voo.horarioPartida || '–'}</div>
                  <div className="td-data">{formatarData(voo.dataPartida)}</div>
                </td>
                <td className="td-center">
                  <div>{voo.horarioChegada || '–'}</div>
                  <div className="td-data">{formatarData(voo.dataChegada)}</div>
                </td>
                <td className="td-center">{voo.duracao || '–'}</td>
                <td>{voo.origem || '–'}</td>
                <td>{voo.destino || '–'}</td>
                <td className="td-cabine">{voo.cabine}</td>
              </tr>
            ))}
            {/* Linhas em branco para aparência do PDF original */}
            {dados.voos.length < 6 &&
              Array.from({ length: Math.max(0, 2 - dados.voos.length) }).map(
                (_, i) => (
                  <tr key={`blank-${i}`} className="tr-blank">
                    <td></td><td></td><td></td><td></td>
                    <td></td><td></td><td></td><td></td>
                  </tr>
                )
              )}
          </tbody>
        </table>
      )}

      {/* ════════ HOSPEDAGEM (se preenchida) ════════ */}
      {dados.nomeHotel && (
        <table className="prop-hotel-table">
          <thead>
            <tr>
              <th colSpan={4} className="th-hotel-title">Hospedagem</th>
            </tr>
            <tr>
              <th>Hotel</th>
              <th>Quarto</th>
              <th>Regime</th>
              <th>Check-in / Check-out</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{dados.nomeHotel}</td>
              <td>{dados.tipoQuarto || '–'}</td>
              <td>{dados.regime}</td>
              <td>
                {formatarData(dados.checkIn)} → {formatarData(dados.checkOut)}
              </td>
            </tr>
          </tbody>
        </table>
      )}

      {/* ════════ VALOR DESTAQUE ════════ */}
      {dados.valorPorPassageiro && (
        <div className="prop-valor-box">
          Valor por passageiro R$ {dados.valorPorPassageiro}
          {dados.quantidadePassageiros > 1 && dados.valorTotal && (
            <span className="prop-valor-total">
              {' '}| Total ({dados.quantidadePassageiros} pax): R$ {dados.valorTotal}
            </span>
          )}
        </div>
      )}

      {/* ════════ PAGAMENTO E BAGAGEM ════════ */}
      <div className="prop-pagamento">
        <p>
          <strong>Forma de pagamento:</strong> {dados.formaPagamento}
          {dados.parcelamento && ` ou ${dados.parcelamento}`}.
        </p>
        {dados.franquiaBagagem && (
          <p><strong>Franquia de bagagem:</strong> {dados.franquiaBagagem}.</p>
        )}
        {dados.taxas && <p>{dados.taxas}</p>}
      </div>

      {/* ════════ BENEFÍCIOS PADRÃO ════════ */}
      <div className="prop-beneficios">
        <p className="beneficios-title">Benefícios ao escolher a Vieira Travel:</p>
        <p>- Assistência especializada pelo seu agente de viagens</p>
        <p>- Acompanhamento personalizado do início ao fim da sua viagem</p>
        <p>- Check-in antecipado realizado por nossa equipe</p>
      </div>

      {/* ════════ OBSERVAÇÕES GERAIS ════════ */}
      {dados.observacoes && (
        <div className="prop-obs">
          <p className="obs-title">Observações:</p>
          <p>{dados.observacoes}</p>
        </div>
      )}

      {/* ════════ RODAPÉ ════════ */}
      <div className="prop-footer">
        <div className="footer-cadastur">
          <div className="footer-cadastur-badge">
             <img 
                src='/images/CadastroTur.png' 
                alt='Cadastro Tur'
                className="CadastroTur-image"
              />
          </div>
        </div>
        <hr className="footer-hr" />
        <p className="footer-aviso">
          Observe acima as opções e cotações para a viagem ou serviço solicitado. As tarifas selecionadas estão
          sujeitas a disponibilidade e alteração sem aviso prévio. Somente a emissão do bilhete ou do voucher
          garantem a tarifa. Tarifa RT (Ida e Volta) só é garantida após a viagem com a mesma companhia.{' '}
          <strong>Valor em reais está de acordo com o valor do câmbio do dia reserva ser tarifada e combinada para toda</strong>
        </p>
      </div>

    </div>
  );
}

export default PreviewProposta;
