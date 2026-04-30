// services/api.js
// Serviço de dados mockados (sem backend real)
// Simula chamadas axios para demonstração

import axios from 'axios';

// Instância axios configurada (pronta para integração futura)
const api = axios.create({
  baseURL: '/api',
  timeout: 5000,
});

// ── Dados mockados - TODAS AS COMPANHIAS AÉREAS ──────────────────────────
export const COMPANHIAS_AEREAS = [
  { id: 'aegean-airlines', nome: 'Aegean Airlines', sigla: 'A3' },
  { id: 'aeroflot', nome: 'Aeroflot', sigla: 'SU' },
  { id: 'aerolineas-argentinas', nome: 'Aerolineas Argentinas', sigla: 'AR' },
  { id: 'aeromexico', nome: 'Aeroméxico', sigla: 'AM' },
  { id: 'air-canada', nome: 'Air Canada', sigla: 'AC' },
  { id: 'air-china', nome: 'Air China', sigla: 'CA' },
  { id: 'air-dolomiti', nome: 'Air Dolomiti', sigla: 'EN' },
  { id: 'air-europa', nome: 'Air Europa', sigla: 'UX' },
  { id: 'air-france', nome: 'Air France', sigla: 'AF' },
  { id: 'air-india', nome: 'Air India', sigla: 'AI' },
  { id: 'air-new-zealand', nome: 'Air New Zealand', sigla: 'NZ' },
  { id: 'air-serbia', nome: 'Air Serbia', sigla: 'JU' },
  { id: 'airasia', nome: 'AirAsia', sigla: 'AK' },
  { id: 'airbaltic', nome: 'AirBaltic', sigla: 'BT' },
  { id: 'alaska-airlines', nome: 'Alaska Airlines', sigla: 'AS' },
  { id: 'alaska-skywest', nome: 'Alaska SkyWest', sigla: 'OO' },
  { id: 'ana', nome: 'All Nippon Airways (ANA)', sigla: 'NH' },
  { id: 'allegiant-air', nome: 'Allegiant Air', sigla: 'G4' },
  { id: 'american-airlines', nome: 'American Airlines', sigla: 'AA' },
  { id: 'asiana-airlines', nome: 'Asiana Airlines', sigla: 'OZ' },
  { id: 'austrian-airlines', nome: 'Austrian Airlines', sigla: 'OS' },
  { id: 'avianca', nome: 'Avianca', sigla: 'AV' },
  { id: 'azul', nome: 'Azul Linhas Aéreas', sigla: 'AD' },
  { id: 'bamboo-airways', nome: 'Bamboo Airways', sigla: 'QH' },
  { id: 'british-airways', nome: 'British Airways', sigla: 'BA' },
  { id: 'brussels-airlines', nome: 'Brussels Airlines', sigla: 'SN' },
  { id: 'bulgaria-air', nome: 'Bulgaria Air', sigla: 'FB' },
  { id: 'cathay-pacific', nome: 'Cathay Pacific', sigla: 'CX' },
  { id: 'cebu-pacific', nome: 'Cebu Pacific', sigla: '5J' },
  { id: 'china-eastern', nome: 'China Eastern Airlines', sigla: 'MU' },
  { id: 'china-southern', nome: 'China Southern Airlines', sigla: 'CZ' },
  { id: 'croatia-airlines', nome: 'Croatia Airlines', sigla: 'OU' },
  { id: 'delta', nome: 'Delta Air Lines', sigla: 'DL' },
  { id: 'easyjet', nome: 'easyJet', sigla: 'U2' },
  { id: 'egyptair', nome: 'EgyptAir', sigla: 'MS' },
  { id: 'emirates', nome: 'Emirates', sigla: 'EK' },
  { id: 'ethiopian-airlines', nome: 'Ethiopian Airlines', sigla: 'ET' },
  { id: 'etihad', nome: 'Etihad Airways', sigla: 'EY' },
  { id: 'eurowings', nome: 'Eurowings', sigla: 'EW' },
  { id: 'finnair', nome: 'Finnair', sigla: 'AY' },
  { id: 'flydubai', nome: 'FlyDubai', sigla: 'FZ' },
  { id: 'garuda-indonesia', nome: 'Garuda Indonesia', sigla: 'GA' },
  { id: 'gol', nome: 'GOL Linhas Aéreas', sigla: 'G3' },
  { id: 'hainan-airlines', nome: 'Hainan Airlines', sigla: 'HU' },
  { id: 'hawaiian-airlines', nome: 'Hawaiian Airlines', sigla: 'HA' },
  { id: 'iberia', nome: 'Iberia', sigla: 'IB' },
  { id: 'icelandair', nome: 'Icelandair', sigla: 'FI' },
  { id: 'indigo', nome: 'IndiGo', sigla: '6E' },
  { id: 'jal', nome: 'Japan Airlines (JAL)', sigla: 'JL' },
  { id: 'jet2', nome: 'Jet2.com', sigla: 'LS' },
  { id: 'jetblue', nome: 'JetBlue Airways', sigla: 'B6' },
  { id: 'jetstar', nome: 'Jetstar Airways', sigla: 'JQ' },
  { id: 'klm', nome: 'KLM Royal Dutch Airlines', sigla: 'KL' },
  { id: 'korean-air', nome: 'Korean Air', sigla: 'KE' },
  { id: 'latam', nome: 'LATAM Airlines', sigla: 'LA' },
  { id: 'lion-air', nome: 'Lion Air', sigla: 'JT' },
  { id: 'lot-polish', nome: 'LOT Polish Airlines', sigla: 'LO' },
  { id: 'lufthansa', nome: 'Lufthansa', sigla: 'LH' },
  { id: 'malaysia-airlines', nome: 'Malaysia Airlines', sigla: 'MH' },
  { id: 'malindo-air', nome: 'Malindo Air', sigla: 'OD' },
  { id: 'oman-air', nome: 'Oman Air', sigla: 'WY' },
  { id: 'pia', nome: 'Pakistan International Airlines (PIA)', sigla: 'PK' },
  { id: 'pal-express', nome: 'PAL Express', sigla: '2P' },
  { id: 'philippine-airlines', nome: 'Philippine Airlines', sigla: 'PR' },
  { id: 'qatar-airways', nome: 'Qatar Airways', sigla: 'QR' },
  { id: 'royal-air-maroc', nome: 'Royal Air Maroc', sigla: 'AT' },
  { id: 'ryanair', nome: 'Ryanair', sigla: 'FR' },
  { id: 'saudi-arabian', nome: 'Saudi Arabian Airlines', sigla: 'SV' },
  { id: 'shenzhen-airlines', nome: 'Shenzhen Airlines', sigla: 'ZH' },
  { id: 'sichuan-airlines', nome: 'Sichuan Airlines', sigla: '3U' },
  { id: 'south-african', nome: 'South African Airways', sigla: 'SA' },
  { id: 'southwest', nome: 'Southwest Airlines', sigla: 'WN' },
  { id: 'spicejet', nome: 'SpiceJet', sigla: 'SG' },
  { id: 'spirit', nome: 'Spirit Airlines', sigla: 'NK' },
  { id: 'spring-airlines', nome: 'Spring Airlines', sigla: '9C' },
  { id: 'srilankan', nome: 'SriLankan Airlines', sigla: 'UL' },
  { id: 'sun-country', nome: 'Sun Country Airlines', sigla: 'SY' },
  { id: 'swiss', nome: 'Swiss International Air Lines', sigla: 'LX' },
  { id: 'tap', nome: 'TAP Air Portugal', sigla: 'TP' },
  { id: 'thai-airways', nome: 'Thai Airways', sigla: 'TG' },
  { id: 'tunisair', nome: 'Tunisair', sigla: 'TU' },
  { id: 'turkish', nome: 'Turkish Airlines', sigla: 'TK' },
  { id: 'united', nome: 'United Airlines', sigla: 'UA' },
  { id: 'vietjet', nome: 'VietJet Air', sigla: 'VJ' },
  { id: 'vietnam-airlines', nome: 'Vietnam Airlines', sigla: 'VN' },
  { id: 'vueling', nome: 'Vueling Airlines', sigla: 'VY' },
  { id: 'westjet', nome: 'WestJet', sigla: 'WS' },
  { id: 'wizz-air', nome: 'Wizz Air', sigla: 'W6' },
  { id: 'xiamen-airlines', nome: 'Xiamen Airlines', sigla: 'MF' },
  { id: 'ita-airways', nome: 'ITA Airways', sigla: 'AZ' },
  { id: 'copa-airlines', nome: 'Copa Airlines', sigla: 'CM' },
  { id: 'jetsmart', nome: 'JetSmart', sigla: 'JA' },
];

export const REGIMES_HOTEL = [
  'Somente hospedagem',
  'Café da manhã incluso',
  'Meia pensão (café + jantar)',
  'Pensão completa',
  'All Inclusive',
];

export const FORMAS_PAGAMENTO = [
  'Via Pix',
  'Cartão de crédito',
  'Boleto bancário',
  'Transferência bancária',
];

export const CABINES = ['ECONOMY', 'PREMIUM ECONOMY', 'BUSINESS', 'FIRST CLASS','QSUITE'];

// Proposta padrão inicial do formulário (ATUALIZADO COM MARCADORES)
export const PROPOSTA_INICIAL = {
  // Dados da empresa
  dataEmissao: new Date().toLocaleDateString('pt-BR'),

  // Cliente
  nomeCliente: '',
  telefone: '',
  email: '',
  cpf: '',

  // ✅ NOVOS MARCADORES - Tipo de cotação
  incluiVoo: true,      // Se deve mostrar a seção de voos
  incluiHotel: true,    // Se deve mostrar a seção de hospedagem

  // Viagem
  origem: '',
  destino: '',
  dataIda: '',
  dataVolta: '',
  quantidadePassageiros: 1,

  // Hoteis (array)
  hoteis: [
    {
      id: 1,
      nomeHotel: '',
      tipoQuarto: '',
      regime: 'Café da manhã incluso',
      checkIn: '',
      checkOut: '',
      valorHotel: '',
    },
  ],

  // Voos (array)
  voos: [
    {
      id: 1,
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

  // Valores
  valorPorPassageiro: '',
  valorTotal: '',
  formaPagamento: 'Via Pix',
  parcelamento: 'À vista ou 3x 5x 9x s/juros',
  franquiaBagagem: '1 bagagem de mão de 10kg + 2 bagagens despachadas de 23kg',
  taxas: '',

  // Observações
  observacoes: '',
};

// Função para buscar companhia por ID
export const buscarCompanhiaPorId = (id) => {
  return COMPANHIAS_AEREAS.find(c => c.id === id);
};

// Simula chamada de API (mock)
export const buscarCompanhias = async () => {
  return new Promise((resolve) =>
    setTimeout(() => resolve(COMPANHIAS_AEREAS), 200)
  );
};

export default api;