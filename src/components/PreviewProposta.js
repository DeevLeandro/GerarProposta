// components/PreviewProposta.js
// Preview visual fiel ao PDF modelo da Vieira Travel

import React, { useState } from 'react';
import { COMPANHIAS_AEREAS } from '../services/api';
import './PreviewProposta.css';

// ── Mapeamento de logos das companhias (Google Drive) ──
const LOGO_URLS = {
  'aegean-airlines': 'https://drive.google.com/thumbnail?id=1E1M7m6M2KcgPpnBvPsCES5EAlDkBb0yb&sz=w200',
  'aeroflot': 'https://drive.google.com/thumbnail?id=1Txsk1aeS-eebwaKMXULfBbtHFT7unGQD&sz=w200',
  'aerolineas-argentinas': 'https://drive.google.com/thumbnail?id=1jPTXDj9qzD5kZx8xxXA_5tEPJDgOH0mT&sz=w200',
  'aeromexico': 'https://drive.google.com/thumbnail?id=1kO1x6-wyPBsTRzsmQhTCGSkF1eVwkBKa&sz=w200',
  'air-canada': 'https://drive.google.com/thumbnail?id=1fC8owMgS-XIB-IjnoHV43x63LMBfVAqo&sz=w200',
  'air-china': 'https://drive.google.com/thumbnail?id=1Izc83h2SdIXQ0FbeOuinrCG4D5gqPyVR&sz=w200',
  'air-dolomiti': 'https://drive.google.com/thumbnail?id=1yLguGN8yQmdqkUiBtxhoU11QrkgIDnS7&sz=w200',
  'air-europa': 'https://drive.google.com/thumbnail?id=1B5mqAHVTu5dLXS7PfRbhGWE7zok8xjuI&sz=w200',
  'air-france': 'https://drive.google.com/thumbnail?id=101v3JG66U-Z2blLU7lpHOGp2B2Fv1ZK4&sz=w200',
  'air-india': 'https://drive.google.com/thumbnail?id=1umEloaOSr9PyXAy8ATGoBfrTtS3RSJW_&sz=w200',
  'air-new-zealand': 'https://drive.google.com/thumbnail?id=1X7psBFEcBHYSRRcE032Il0LBAeQlxSjc&sz=w200',
  'air-serbia': 'https://drive.google.com/thumbnail?id=1Mcn6csiplHIDgoCm6VUfcrDpcKLdDlNn&sz=w200',
  'airasia': 'https://drive.google.com/thumbnail?id=17-KQTn-JkQYGJNK9LrjFxLOFRWBKx4Lm&sz=w200',
  'airbaltic': 'https://drive.google.com/thumbnail?id=1_ATe0v-oCuSelB-XpP_y-WuSKIxIucAB&sz=w200',
  'alaska-airlines': 'https://drive.google.com/thumbnail?id=1tbwFJP4RSSHjNvSo-CHKmOVzgh3KspCr&sz=w200',
  'alaska-skywest': 'https://drive.google.com/thumbnail?id=19EQjFx2c1dxIaMcT_yqSnfyir-vq5b7i&sz=w200',
  'ana': 'https://drive.google.com/thumbnail?id=169oHuAgqXV5Tevzc-GD6vZs2okvuQahv&sz=w200',
  'allegiant-air': 'https://drive.google.com/thumbnail?id=1-qDx00dlTBTRswOcCJJ4EGaAcJV9jEUK&sz=w200',
  'american-airlines': 'https://drive.google.com/thumbnail?id=1MTG6k8pjyQG3RH8T1RB75NFLqChPUM3R&sz=w200',
  'asiana-airlines': 'https://drive.google.com/thumbnail?id=1EIh5MZA89aSonzHEj4PVFF9gIoiggQTK&sz=w200',
  'austrian-airlines': 'https://drive.google.com/thumbnail?id=1EY6ZT26k1Xw-GW_12RhPyVLYMr_f00Tf&sz=w200',
  'avianca': 'https://drive.google.com/thumbnail?id=1ZsCRxeiOXBjLYWSXGmDuXhbMBeD_0A2F&sz=w200',
  'azul': 'https://drive.google.com/thumbnail?id=1Hj1EGfMWzZcFr6yyEnnQOuOF9FsfM8W6&sz=w200',
  'bamboo-airways': 'https://drive.google.com/thumbnail?id=1aVZ2kYVoGkA92TXejPk4EKlWjcq4sL5p&sz=w200',
  'british-airways': 'https://drive.google.com/thumbnail?id=114AetyCL6nQa0myWP_2f4pUHflwBC9EE&sz=w200',
  'brussels-airlines': 'https://drive.google.com/thumbnail?id=1LCO5ScUvHHauTGCJRN-DSFkwUgkbNUqK&sz=w200',
  'bulgaria-air': 'https://drive.google.com/thumbnail?id=1_r9vDfHGVDcCKHEA091W4zr879hVRyT0&sz=w200',
  'cathay-pacific': 'https://drive.google.com/thumbnail?id=13dr_qZUHwGtybnzWK1mDgTuBLZEuLKlR&sz=w200',
  'cebu-pacific': 'https://drive.google.com/thumbnail?id=1GT17Q2XwwAdSw1pthKwPcCPVIOsMhe-U&sz=w200',
  'china-eastern': 'https://drive.google.com/thumbnail?id=1u9OZvjWx8ivZyNRAyaFKi8AOBCausl8d&sz=w200',
  'china-southern': 'https://drive.google.com/thumbnail?id=1xCglhO2O1laCZr2LT00MChyrogh3r-ul&sz=w200',
  'croatia-airlines': 'https://drive.google.com/thumbnail?id=1U4j3UaFbvDdG6e1BMELLdT2pUyDCGsWJ&sz=w200',
  'delta': 'https://drive.google.com/thumbnail?id=1_-iu72capUBwdZ2H4Ei07jOOcqIVyYqD&sz=w200',
  'easyjet': 'https://drive.google.com/thumbnail?id=1ig9JZeIgvjvIxB9F1F58ITl9abQlFkIK&sz=w200',
  'egyptair': 'https://drive.google.com/thumbnail?id=1C5wam9svop8yQrFyIc7P_OjD4z0lWQJg&sz=w200',
  'emirates': 'https://drive.google.com/thumbnail?id=1DmxXMys8vywaRpQ38HLgUi41b15WkOB_&sz=w200',
  'ethiopian-airlines': 'https://drive.google.com/thumbnail?id=1nQPS77M4nFJ3vUF93Q04QL71ckK_-0u8&sz=w200',
  'etihad': 'https://drive.google.com/thumbnail?id=1QnwIQSVJCU0KW7k6NHsMQquxKbFpdmpP&sz=w200',
  'eurowings': 'https://drive.google.com/thumbnail?id=1-uZtbrG07KNM0_qmk6We1KqMZ4B1R7HQ&sz=w200',
  'finnair': 'https://drive.google.com/thumbnail?id=1WQR47AHp9SAd7yyTvxwuPmCF-E-MiOnF&sz=w200',
  'flydubai': 'https://drive.google.com/thumbnail?id=1UgvIeBk_CgOFrvEAGVbE1INhpzdw2PE6&sz=w200',
  'garuda-indonesia': 'https://drive.google.com/thumbnail?id=1QO1J4ZQCyDRoMqraYtQWDIRt5u7WNmXo&sz=w200',
  'gol': 'https://drive.google.com/thumbnail?id=17sUqcoHTn0rNXZqdu49cKVonesLgxvN5&sz=w200',
  'hainan-airlines': 'https://drive.google.com/thumbnail?id=1tD0ooIG1PDDiZbOtRg3-dPLC0T-M0ttQ&sz=w200',
  'hawaiian-airlines': 'https://drive.google.com/thumbnail?id=17H1lIuDjgql3sYSQu8vjq7ZmqRMfZEaT&sz=w200',
  'iberia': 'https://drive.google.com/thumbnail?id=1_3J3biID2u5-3QBaW8FxLVDzbrcf0EGl&sz=w200',
  'icelandair': 'https://drive.google.com/thumbnail?id=1kJGhlEdsH61uTfLZVT9LKraT2tW_cs0w&sz=w200',
  'indigo': 'https://drive.google.com/thumbnail?id=1rciJ_w31SQkjXNSIW5u4PpgmxKbCxurn&sz=w200',
  'jal': 'https://drive.google.com/thumbnail?id=1Zv25uPFVnAND_KRyve-piYMuR_0Vq0Ys&sz=w200',
  'jet2': 'https://drive.google.com/thumbnail?id=1Z7do3JYCmPeLCigdxAAgs9ouhkrwOSq2&sz=w200',
  'jetblue': 'https://drive.google.com/thumbnail?id=1nx8oP572aSK4do_6SuI9Z1ChmL5Qj6uj&sz=w200',
  'jetstar': 'https://drive.google.com/thumbnail?id=1WLP0gyfgVyPW___OJiRpLjsNYWiy9sSs&sz=w200',
  'klm': 'https://drive.google.com/thumbnail?id=1XskHdzzN2t0-TknthfM3jqM2CjHn9qtW&sz=w200',
  'korean-air': 'https://drive.google.com/thumbnail?id=1LL9rW81NWmEugU4ILmkV6Gkx6ou-AlNL&sz=w200',
  'latam': 'https://drive.google.com/thumbnail?id=1vaR6qFQcjAkpycu8c3rRzeZNVEB9FeoD&sz=w200',
  'lion-air': 'https://drive.google.com/thumbnail?id=1o-Fw53pNMs4mJPuYMT3cGsjsNSobIYmQ&sz=w200',
  'lot-polish': 'https://drive.google.com/thumbnail?id=1pvDHOcA1XlPABQa2W9pHc8-ysmwuEqds&sz=w200',
  'lufthansa': 'https://drive.google.com/thumbnail?id=1qonLKlkAe_GIgvP_GULaX0F8E8SMmG10&sz=w200',
  'malaysia-airlines': 'https://drive.google.com/thumbnail?id=1xr8qEox91w8Jcs9p525D7FIwumcIoTZB&sz=w200',
  'malindo-air': 'https://drive.google.com/thumbnail?id=186nCLF0K1zTSuz3Wd72GAlUW7PXckc_3&sz=w200',
  'oman-air': 'https://drive.google.com/thumbnail?id=1hiqetcTMCatlgW2Q8NSxVDqWoNzNNm3F&sz=w200',
  'pia': 'https://drive.google.com/thumbnail?id=1h5apCg71SvlN_5nt-CYblQV1KXizCMlM&sz=w200',
  'pal-express': 'https://drive.google.com/thumbnail?id=1F492Ss2xgV8iAAsUEcPHFtAgnd25-YVM&sz=w200',
  'philippine-airlines': 'https://drive.google.com/thumbnail?id=1Z3wDzM7CRnPPPnVK1lxk5UNznUCqwxUM&sz=w200',
  'qatar-airways': 'https://drive.google.com/thumbnail?id=1iHOKPDCzRregunED2uF-kshDtH6_13OT&sz=w200',
  'royal-air-maroc': 'https://drive.google.com/thumbnail?id=162IQCCvWY15IUYnd-K22DPX4Ft7kkAN9&sz=w200',
  'ryanair': 'https://drive.google.com/thumbnail?id=1Rq94VRq_zp7JY2cwxzDXWYufrLYBlHyN&sz=w200',
  'saudi-arabian': 'https://drive.google.com/thumbnail?id=1WJkW0ooinENiPtfTvEajs9HhoTIsQoL2&sz=w200',
  'shenzhen-airlines': 'https://drive.google.com/thumbnail?id=1VbazM3Be9QfcrAeAl0RVa8c0zeNbWdVS&sz=w200',
  'sichuan-airlines': 'https://drive.google.com/thumbnail?id=1Xr8URKlIuFiOGvtTB1yfy8QHBzQdZOMR&sz=w200',
  'south-african': 'https://drive.google.com/thumbnail?id=1Tj_ROKat79nBrxgYxov6LEtJy8XZBw6T&sz=w200',
  'southwest': 'https://drive.google.com/thumbnail?id=1JEyoGiZNr9OBlkjQd1hJIKarFwpjpvBN&sz=w200',
  'spicejet': 'https://drive.google.com/thumbnail?id=1Lmhgb7XPABvlLAaUUwpBqIBGAEhVof-d&sz=w200',
  'spirit': 'https://drive.google.com/thumbnail?id=1XWEml0SFg80OuRyuGoghrEVkNa0sTWMy&sz=w200',
  'spring-airlines': 'https://drive.google.com/thumbnail?id=1ziZ2iLksPHEgCTY5rVAHknJbjasU1Ew3&sz=w200',
  'srilankan': 'https://drive.google.com/thumbnail?id=1lWfrFsGsd3g9CWgNh4YOJ_lgNdQ5W3DF&sz=w200',
  'sun-country': 'https://drive.google.com/thumbnail?id=1iNOhuo0TF0GmR-oLKds1taOtCcDedn-e&sz=w200',
  'swiss': 'https://drive.google.com/thumbnail?id=1rEdhcCKhfB10yi7Mg7NtZ92-4POOROa_&sz=w200',
  'tap': 'https://drive.google.com/thumbnail?id=11_vIsuWGkqtIbfsJRlaXrz8Pml1Xr_3X&sz=w200',
  'thai-airways': 'https://drive.google.com/thumbnail?id=1WKd5elleas6tG4bxDLBMddkfhah2DVo0&sz=w200',
  'tunisair': 'https://drive.google.com/thumbnail?id=1Od2AmFVPOphQAalzwA2j-z7KeSv5Y-s-&sz=w200',
  'turkish': 'https://drive.google.com/thumbnail?id=1gGCNurxeGpPhayCoLppGLlvi_7p6cv3s&sz=w200',
  'united': 'https://drive.google.com/thumbnail?id=1fc9-8BL6cQQglhg4VSCbswcNyNq73RrX&sz=w200',
  'vietjet': 'https://drive.google.com/thumbnail?id=1nn_nscTaxQ8CoEfi8EdvSyGY6AjFvvsc&sz=w200',
  'vietnam-airlines': 'https://drive.google.com/thumbnail?id=1Vw2mI6k08ccJmDTwRkxGpJ4WTezlIJU1&sz=w200',
  'vueling': 'https://drive.google.com/thumbnail?id=1hzAomz6_qN4I5SbkLgNc1tTajI9gpKMl&sz=w200',
  'westjet': 'https://drive.google.com/thumbnail?id=1Kh1WN6oj4HzcgPcLPe3zVeGX-uLn4N6r&sz=w200',
  'wizz-air': 'https://drive.google.com/thumbnail?id=1EuB8VyamEy_vFlqJlQplploXsv0CQLl3&sz=w200',
  'xiamen-airlines': 'https://drive.google.com/thumbnail?id=1ZBg_HANX-JL21yuCDYcIlt7LhKcJoMsM&sz=w200',
  'ita-airways': 'https://drive.google.com/thumbnail?id=1fktPFpJBrdKoDbipH3mOhKwTJfw33JBR&sz=w200',
  'copa-airlines': 'https://drive.google.com/thumbnail?id=1CZ_Yjxs35z4epA91IS1D-xYLnGX18L2D&sz=w200',
  'jetsmart': 'https://drive.google.com/thumbnail?id=19P4vP_U0wcQSWkTqBJuEdrzLovXi3W7V&sz=w200',
};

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

// Componente de logo com suporte a cache e fallback
function LogoCompanhia({ id }) {
  const [erroImagem, setErroImagem] = useState(false);
  const logoUrl = LOGO_URLS[id];
  const nome = nomeCompanhia(id);
  
  const getBgColor = (id) => {
    const cores = {
      'emirates': '#CC0000',
      'delta': '#003087',
      'lufthansa': '#05164D',
      'tap': '#006737',
      'air-france': '#002157',
      'klm': '#009FDF',
      'qatar-airways': '#5C0632',
      'turkish': '#C8102E',
      'united': '#003087',
      'american-airlines': '#0078D2',
      'gol': '#FF6600',
      'azul': '#004B93',
      'latam': '#D4002A',
      'british-airways': '#2E5A9C',
      'ryanair': '#F7B32B',
    };
    return cores[id] || '#444';
  };

  if (logoUrl && !erroImagem) {
    return (
      <div className="logo-companhia-img">
        <img 
          src={logoUrl} 
          alt={nome}
          className="logo-image-companhia"
          onError={() => setErroImagem(true)}
        />
        <span className="logo-nome">{nome}</span>
      </div>
    );
  }
  
  const sigla = nome.slice(0, 2).toUpperCase();
  
  return (
    <div className="logo-companhia" style={{ background: getBgColor(id), color: '#fff' }}>
      {sigla}
      <span className="logo-nome">{nome}</span>
    </div>
  );
}

// ── Componente principal ───────────────────────────────────
function PreviewProposta({ dados }) {
  const hoje = new Date().toLocaleDateString('pt-BR');
  
  const hoteisPreenchidos = dados.hoteis?.filter(hotel => hotel.nomeHotel && hotel.nomeHotel.trim() !== '') || [];
  const voosPreenchidos = dados.voos?.filter(voo => voo.numeroVoo && voo.numeroVoo.trim() !== '') || [];

  const mostrarVoos = dados.incluiVoo && voosPreenchidos.length > 0;
  const mostrarHoteis = dados.incluiHotel && hoteisPreenchidos.length > 0;

  return (
    <div id="preview-proposta" className="proposta-a4">

      {/* CABEÇALHO */}
      <div className="prop-header">
        <div className="prop-empresa">
          <div className="prop-logo-v">
            <img 
              src='/images/Logo.png' 
              alt='Logo Vieira'
              className="logo-image"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/images/Logo.png';
              }}
            />
          </div>
          <div className="prop-empresa-info">
            <div>CNPJ: 55.664.021/0001-01</div>
            <div>(47) 9 9615-0436</div>
            <div>RUA 2380 Nº 89 - Centro</div>
            <div><strong>BALNEÁRIO CAMBORIÚ/SC</strong></div>
          </div>
        </div>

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
                <td className="prop-date-cell"></td>
              </tr>
              {dados.telefone && (
                <tr>
                  <td className="prop-label-cell">Tel:</td>
                  <td className="prop-value-cell">{dados.telefone}</td>
                  <td className="prop-date-cell"></td>
                </tr>
              )}
              {dados.email && (
                <tr>
                  <td className="prop-label-cell">E-mail:</td>
                  <td className="prop-value-cell">{dados.email}</td>
                  <td className="prop-date-cell"></td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="prop-divider"></div>

      {/* ROTA E DATAS */}
      {(dados.origem || dados.destino || dados.dataIda || dados.dataVolta) && (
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
      )}

      {/* TABELA DE VOOS */}
      {mostrarVoos && (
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
          </tbody>
        </table>
      )}

      {/* HOSPEDAGEM */}
      {mostrarHoteis && (
        <>
          {hoteisPreenchidos.map((hotel, idx) => (
            <div key={hotel.id} className="prop-hotel-wrapper">
              <table className="prop-hotel-table">
                <thead>
                  <tr>
                    <th colSpan={4} className="th-hotel-title">
                      Hospedagem {hoteisPreenchidos.length > 1 ? `#${idx + 1}` : ''}
                    </th>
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
                    <td>{hotel.nomeHotel}</td>
                    <td>{hotel.tipoQuarto || '–'}</td>
                    <td>{hotel.regime}</td>
                    <td>
                      {formatarData(hotel.checkIn)} → {formatarData(hotel.checkOut)}
                    </td>
                  </tr>
                </tbody>
              </table>
              
              {hotel.valorHotel && hotel.valorHotel.trim() !== '' && (
                <div className="prop-hotel-valor">
                  <strong>Valor da Hospedagem:</strong> R$ {hotel.valorHotel}
                </div>
              )}
            </div>
          ))}
        </>
      )}

      {/* AVISO SE NENHUM SERVIÇO SELECIONADO */}
      {!mostrarVoos && !mostrarHoteis && (
        <div className="prop-aviso-servicos">
          <p>⚠️ Nenhum serviço selecionado para esta cotação.</p>
          <p className="aviso-sub">Selecione "Incluir Voo" e/ou "Incluir Hospedagem" no formulário.</p>
        </div>
      )}

      {/* VALOR DESTAQUE */}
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

      {/* PAGAMENTO E BAGAGEM */}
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

      {/* BENEFÍCIOS PADRÃO */}
      <div className="prop-beneficios">
        <p className="beneficios-title">Benefícios ao escolher a Vieira Travel:</p>
        <p>- Assistência especializada pelo seu agente de viagens</p>
        <p>- Acompanhamento personalizado do início ao fim da sua viagem</p>
        <p>- Check-in antecipado realizado por nossa equipe</p>
      </div>

      {/* OBSERVAÇÕES GERAIS */}
      {dados.observacoes && (
        <div className="prop-obs">
          <p className="obs-title">Observações:</p>
          <p>{dados.observacoes}</p>
        </div>
      )}

      {/* RODAPÉ */}
      <div className="prop-footer">
        <div className="footer-cadastur">
          <div className="footer-cadastur-badge">
            <img 
              src='/images/CadastroTur.png' 
              alt='Cadastro Tur'
              className="CadastroTur-image"
              onError={(e) => {
                e.target.onerror = null;
                e.target.style.display = 'none';
              }}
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