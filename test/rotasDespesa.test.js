const express = require('express');
const { default: mongoose } = require('mongoose');
const connectDB = require('../src/db/connectDB');
const { tratarErros } = require('../src/middleware/tratarErros.middleware');
const { DespesaModel } = require('../src/model/despesa.model');
const { registrarRotas } = require('../src/routers/index.routes');

const despesa = {
  nomeProduto: 'Mouse',
  categoria: 'eletronicos',
  valor: 50,
  responsavel: 'Alfredo',
  vencimento: '31/01/2024',
  descricao: 'Compra parcelada',
  parcelas: 3,
  finalizada: 1,
};

describe('Rotas de despesa', () => {
  let servidor;
  let url;

  beforeAll(async () => {
    await connectDB();
    const app = express();
    app.use(express.json());
    registrarRotas(app);
    app.use(tratarErros);
    await new Promise((resolve) => {
      servidor = app.listen(0, '127.0.0.1', resolve);
    });
    url = `http://127.0.0.1:${servidor.address().port}/despesa`;
  });

  beforeEach(async () => {
    await DespesaModel.deleteMany({});
    await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(despesa),
    });
  });

  afterAll(async () => {
    await new Promise((resolve) => servidor.close(resolve));
    await DespesaModel.deleteMany({});
    await mongoose.disconnect();
  });

  async function buscar(caminho = '') {
    const resposta = await fetch(`${url}${caminho}`);
    return { status: resposta.status, body: await resposta.json() };
  }

  test('lista todas as parcelas sem filtros', async () => {
    const { status, body } = await buscar();
    expect(status).toBe(200);
    expect(body.map(({ vencimento }) => vencimento.slice(0, 10))).toEqual(['2024-01-31', '2024-02-29', '2024-03-31']);
  });

  test.each([
    ['?situacao=Finalizada', 1],
    ['?situacao=Finalizada,Pendente', 3],
    ['?situacao=Atrasada', 0],
    ['?dataInicio=2024-02-01', 2],
    ['?dataInicio=2024-02-01&dataFim=2024-02-29', 1],
    ['?responsavel=Outro', 0],
    ['?categoria=eletronicos&situacao=Pendente', 2],
  ])('filtra pela URL com %s', async (filtro, quantidade) => {
    const { status, body } = await buscar(filtro);
    expect(status).toBe(200);
    expect(body.length).toBe(quantidade);
  });

  test.each([
    ['?situacao=Paga', 'situacao'],
    ['?situacao=Pendente&situacao=Atrasada', 'situacao'],
    ['?dataInicio=31/01/2024', 'dataInicio'],
    ['?dataFim=2024-02-31', 'dataFim'],
    ['?datainicio=2024-01-01', 'datainicio'],
  ])('recusa o filtro %s', async (filtro, campo) => {
    const { status, body } = await buscar(filtro);
    expect(status).toBe(400);
    expect(body.erros).toEqual([{ campo, mensagem: expect.any(String) }]);
  });

  test('busca uma despesa por id', async () => {
    const { body: despesas } = await buscar();
    expect(await buscar(`/${despesas[1]._id}`)).toEqual({ status: 200, body: despesas[1] });
  });

  test('responde 404 quando o id nao existe', async () => {
    expect(await buscar('/000000000000000000000000')).toEqual({ status: 404, body: { message: 'Despesa não encontrada.' } });
  });

  test('responde 400 quando o id e invalido', async () => {
    expect(await buscar('/abc')).toEqual({ status: 400, body: { message: 'Id inválido.' } });
  });

  test('remove todas as despesas', async () => {
    const resposta = await fetch(url, { method: 'DELETE' });
    expect(resposta.status).toBe(200);
    expect((await buscar()).body).toEqual([]);
  });
});
