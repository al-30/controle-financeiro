import mongoose from 'mongoose';
import { afterAll, beforeAll, beforeEach, describe, expect, test } from 'vitest';
import { criarApp } from '../src/app';
import type { ErroCampo } from '../src/errors/AppError';
import { DespesaModel } from '../src/model/despesa.model';
import type { NovaDespesa } from '../src/types/despesa';
import { conectarBancoTeste } from './helpers/conectarBancoTeste';
import { iniciarServidor, type ServidorTeste } from './helpers/iniciarServidor';

interface DespesaResposta {
  _id: string;
  vencimento: string;
}

interface Resposta<T> {
  status: number;
  body: T;
}

const despesa: NovaDespesa = {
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
  let servidor: ServidorTeste;
  let url: string;

  beforeAll(async () => {
    await conectarBancoTeste();
    servidor = await iniciarServidor(criarApp());
    url = `${servidor.url}/despesa`;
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
    await servidor.fechar();
    await DespesaModel.deleteMany({});
    await mongoose.disconnect();
  });

  async function buscar<T>(caminho = ''): Promise<Resposta<T>> {
    const resposta = await fetch(`${url}${caminho}`);
    return { status: resposta.status, body: (await resposta.json()) as T };
  }

  test('responde em JSON ao cadastrar', async () => {
    const resposta = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(despesa),
    });
    expect(resposta.status).toBe(201);
    expect(await resposta.json()).toEqual({ message: 'Cadastro realizado com sucesso' });
  });

  test('lista todas as parcelas sem filtros', async () => {
    const { status, body } = await buscar<DespesaResposta[]>();
    expect(status).toBe(200);
    expect(body.map(({ vencimento }) => vencimento.slice(0, 10))).toEqual([
      '2024-01-31',
      '2024-02-29',
      '2024-03-31',
    ]);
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
    const { status, body } = await buscar<DespesaResposta[]>(filtro);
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
    const { status, body } = await buscar<{ erros: ErroCampo[] }>(filtro);
    expect(status).toBe(400);
    expect(body.erros).toEqual([{ campo, mensagem: expect.any(String) }]);
  });

  test('busca uma despesa por id', async () => {
    const { body: despesas } = await buscar<DespesaResposta[]>();
    expect(await buscar(`/${despesas[1]?._id}`)).toEqual({ status: 200, body: despesas[1] });
  });

  test('responde 404 quando o id nao existe', async () => {
    expect(await buscar('/000000000000000000000000')).toEqual({
      status: 404,
      body: { message: 'Despesa não encontrada.' },
    });
  });

  test('responde 400 quando o id e invalido', async () => {
    expect(await buscar('/abc')).toEqual({ status: 400, body: { message: 'Id inválido.' } });
  });

  test('deleta todas as despesas', async () => {
    const resposta = await fetch(url, { method: 'DELETE' });
    expect(resposta.status).toBe(200);
    expect(await resposta.json()).toEqual({ message: 'Despesas deletadas com sucesso' });
    expect((await buscar()).body).toEqual([]);
  });

  test('deleta uma despesa por id e mantem as outras', async () => {
    const { body: despesas } = await buscar<DespesaResposta[]>();
    const id = despesas[1]?._id;

    const resposta = await fetch(`${url}/${id}`, { method: 'DELETE' });

    expect(resposta.status).toBe(200);
    expect(await resposta.json()).toEqual({ message: 'Despesa deletada com sucesso' });

    const { body: restantes } = await buscar<DespesaResposta[]>();
    expect(restantes).toEqual([despesas[0], despesas[2]]);
  });

  test('responde 404 ao deletar um id que nao existe', async () => {
    const resposta = await fetch(`${url}/000000000000000000000000`, { method: 'DELETE' });

    expect(resposta.status).toBe(404);
    expect(await resposta.json()).toEqual({ message: 'Despesa não encontrada.' });

    expect((await buscar<DespesaResposta[]>()).body).toHaveLength(3);
  });

  test('responde 400 ao deletar um id invalido', async () => {
    const resposta = await fetch(`${url}/abc`, { method: 'DELETE' });

    expect(resposta.status).toBe(400);
    expect(await resposta.json()).toEqual({ message: 'Id inválido.' });
  });
});
