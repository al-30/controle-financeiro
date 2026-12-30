import mongoose from 'mongoose';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { DespesaModel } from '../src/model/despesa.model';
import { buscarDespesas } from '../src/services/despesas/buscarDespesas.service';
import { cadastrarDespesa } from '../src/services/despesas/cadastrarDespesa.service';
import type { NovaDespesa } from '../src/types/despesa';
import { conectarBancoTeste } from './helpers/conectarBancoTeste';

describe('Cria e deleta despesas', () => {
  const idComum = 'test08';
  beforeAll(async () => {
    await conectarBancoTeste();
  });

  afterAll(async () => {
    await DespesaModel.deleteMany({ idComumParcelas: idComum });
    await mongoose.disconnect();
  });
  
  test('Listar parcela com idComum: test08', async () => {
    const resp = await DespesaModel.find({ idComumParcelas: idComum });
    expect(resp.length).toBeLessThanOrEqual(0);
  });

  test('Criar despesa Pendentes', async () => {
    const despesa: NovaDespesa = {
      nomeProduto: 'Notebook',
      categoria: 'eletronicos',
      valor: 90,
      parcelas: 5,
      responsavel: 'Alfredo',
      vencimento: '25/02/2024',
      descricao: 'Novo notebook, parcelado em infinitas vezes',
      situacao: 'Pendente',
    };
    const resp = await cadastrarDespesa(despesa, idComum);
    expect(resp).toBe('Cadastro realizado com sucesso');
  });

  test('Listar despesas, parametro idComumParcelas: idComum', async () => {
    const resp = await buscarDespesas({ idComumParcelas: idComum });

    expect(resp.length).toBeGreaterThan(0);
  });
});
