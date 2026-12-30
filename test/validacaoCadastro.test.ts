import express from 'express';
import { afterAll, beforeAll, describe, expect, test, vi } from 'vitest';
import type { ErroCampo } from '../src/errors/AppError';
import { tratarErros, tratarRotaInexistente } from '../src/middleware/tratarErros.middleware';
import { validarBody } from '../src/middleware/validarBody.middleware';
import type { NovaDespesa } from '../src/types/despesa';
import { validarNovaDespesa } from '../src/validators/novaDespesa.validator';
import { iniciarServidor, type ServidorTeste } from './helpers/iniciarServidor';

const despesa: NovaDespesa = {
  nomeProduto: 'Mouse',
  categoria: 'eletronicos',
  valor: 50,
  responsavel: 'Alfredo',
  vencimento: '25/02/2024',
  descricao: 'Compra a vista',
};

describe('Validacao do cadastro de despesa', () => {
  let servidor: ServidorTeste;
  let url: string;

  beforeAll(async () => {
    const app = express();
    app.use(express.json());
    app.post('/', validarBody(validarNovaDespesa), (req, res) => res.status(201).json(req.body));
    app.get('/falha', () => {
      throw new Error('detalhe interno');
    });
    app.use(tratarRotaInexistente);
    app.use(tratarErros);
    servidor = await iniciarServidor(app);
    url = servidor.url;
  });

  afterAll(() => servidor.fechar());

  async function enviar(body: unknown): Promise<{ status: number; body: { erros: ErroCampo[] } }> {
    const resposta = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    });
    return { status: resposta.status, body: (await resposta.json()) as { erros: ErroCampo[] } };
  }

  test('aceita uma despesa valida e descarta campos desconhecidos', async () => {
    const resposta = await enviar({ ...despesa, extra: 1 });
    expect(resposta).toEqual({ status: 201, body: despesa });
  });

  test.each([
    ['parcelas', 0],
    ['parcelas', 1.5],
    ['parcelas', null],
    ['parcelas', 421],
    ['situacao', 'Paga'],
    ['valor', '50'],
    ['nomeProduto', ''],
    ['vencimento', '2024-02-25'],
    ['vencimento', undefined],
    ['atrasada', -1],
  ])('recusa %s com valor %s', async (campo, valor) => {
    const resposta = await enviar({ ...despesa, [campo]: valor });
    expect(resposta.status).toBe(400);
    expect(resposta.body.erros).toEqual([{ campo, mensagem: expect.any(String) }]);
  });

  test('informa todos os campos obrigatorios de uma vez', async () => {
    const resposta = await enviar({});
    expect(resposta.body.erros.map(({ campo }) => campo).sort()).toEqual(
      Object.keys(despesa).sort(),
    );
  });

  test('responde em JSON quando o corpo nao e um JSON valido', async () => {
    expect(await enviar('{invalido')).toEqual({ status: 400, body: { message: 'JSON inválido.' } });
  });

  test('responde 404 em JSON para rota inexistente', async () => {
    const resposta = await fetch(`${url}/nada`);
    expect(resposta.status).toBe(404);
    expect(await resposta.json()).toEqual({ message: 'Rota não encontrada.' });
  });

  test('nao expoe detalhes de erros inesperados', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    const resposta = await fetch(`${url}/falha`);
    expect(resposta.status).toBe(500);
    expect(await resposta.json()).toEqual({ message: 'Erro interno do servidor.' });
    log.mockRestore();
  });
});
