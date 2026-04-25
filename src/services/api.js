// services/api.js
// Serviço de dados mockados (sem backend real)
// Simula chamadas axios para demonstração

import axios from 'axios';

// Instância axios configurada (pronta para integração futura)
const api = axios.create({
  baseURL: '/api',
  timeout: 5000,
});

// ── Dados mockados ──────────────────────────────────────────
export const COMPANHIAS_AEREAS = [
  { id: 'emirates',  nome: 'Emirates',         sigla: 'EK' },
  { id: 'latam',     nome: 'LATAM Airlines',   sigla: 'LA' },
  { id: 'gol',       nome: 'GOL Linhas Aéreas',sigla: 'G3' },
  { id: 'azul',      nome: 'Azul Linhas Aéreas',sigla: 'AD' },
  { id: 'american',  nome: 'American Airlines', sigla: 'AA' },
  { id: 'united',    nome: 'United Airlines',   sigla: 'UA' },
  { id: 'lufthansa', nome: 'Lufthansa',         sigla: 'LH' },
  { id: 'tap',       nome: 'TAP Air Portugal',  sigla: 'TP' },
  { id: 'airfrance', nome: 'Air France',        sigla: 'AF' },
  { id: 'klm',       nome: 'KLM',               sigla: 'KL' },
  { id: 'qatar',     nome: 'Qatar Airways',     sigla: 'QR' },
  { id: 'turkish',   nome: 'Turkish Airlines',  sigla: 'TK' },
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

export const CABINES = ['ECONOMY', 'PREMIUM ECONOMY', 'BUSINESS', 'FIRST CLASS'];

// Proposta padrão inicial do formulário
export const PROPOSTA_INICIAL = {
  // Dados da empresa
  dataEmissao: new Date().toLocaleDateString('pt-BR'),

  // Cliente
  nomeCliente: '',
  telefone: '',
  email: '',
  cpf: '',

  // Viagem
  origem: '',
  destino: '',
  dataIda: '',
  dataVolta: '',
  quantidadePassageiros: 1,

  // Hotel
  nomeHotel: '',
  tipoQuarto: '',
  regime: 'Café da manhã incluso',
  checkIn: '',
  checkOut: '',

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

// Simula chamada de API (mock)
export const buscarCompanhias = async () => {
  return new Promise((resolve) =>
    setTimeout(() => resolve(COMPANHIAS_AEREAS), 200)
  );
};

export default api;
