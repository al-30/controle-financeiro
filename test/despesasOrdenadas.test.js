const { default: mongoose } = require('mongoose');
const connectDB = require('../src/db/connectDB');
require('dotenv').config();
const { buscarDespesas } = require('../src/services/despesas/buscarDespesas.service');
const { cadastrarDespesa } = require('../src/services/despesas/cadastrarDespesa.service');
const { removerTodasDespesas } = require('../src/services/despesas/removerTodasDespesas.service');

describe('verifica se das despesas estao chegando ordenadas ', () => {
  beforeAll(async () => {
    await connectDB();
    const item1 = {
      nomeProduto: 'Celular',
      categoria: 'eletronicos',
      valor: 200,
      parcelas: 10,
      responsavel: 'Alfredo,Ana',
      vencimento: '03/01/2024',
      descricao: 'teste de parcelamento',
      situacao: 'Pendente',
    };
    const item2 = {
      nomeProduto: 'Teclado',
      categoria: 'eletronicos',
      valor: 200,
      parcelas: 10,
      responsavel: 'Alfredo,Ana',
      vencimento: '03/01/2023',
      descricao: 'teste de parcelamento',
      situacao: 'Pendente',
    };
    await cadastrarDespesa(item1, 5);
    await cadastrarDespesa(item2, 10);
  });
  afterAll(async () => {
    await removerTodasDespesas();
    await mongoose.disconnect();
  });
  test('Ordenadas por vencimento', async () => {
    const response = await buscarDespesas({ situacao: 'Pendente' });
    const ordenadoPeloDB = response.map((item) => item.vencimento);
    const exemploOrdenado = response.map((item) => item.vencimento).sort((a, b) => a - b);
    expect(ordenadoPeloDB).toEqual(exemploOrdenado);
  });
});
