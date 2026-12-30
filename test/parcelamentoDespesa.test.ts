import mongoose from 'mongoose';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { DespesaModel } from '../src/model/despesa.model';
import { cadastrarDespesa } from '../src/services/despesas/cadastrarDespesa.service';
import type { NovaDespesa } from '../src/types/despesa';
import { conectarBancoTeste } from './helpers/conectarBancoTeste';
import { deletarPorIdComum } from './helpers/deletarPorIdComum';

describe('Crud', () => {
  beforeAll(async () => {
    await conectarBancoTeste();
    await deletarPorIdComum('test');
  });
  afterAll(async () => {
    await deletarPorIdComum('test');
    await mongoose.disconnect();
  });

  test('Criar despesa Situacao:Pendente', async () => {
    const despesa: NovaDespesa = {
      nomeProduto: 'Notebook',
      categoria: 'eletronicos',
      valor: 90,
      parcelas: 1,
      responsavel: 'Alfredo',
      vencimento: '25/02/2024',
      descricao: 'Novo notebook, parcelado em infinitas vezes',
      situacao: 'Pendente',
    };
    const resp = await cadastrarDespesa(despesa, 'test03');
    expect(resp).toBe('Cadastro realizado com sucesso');
  });
  test('Criar despesa Finalizada', async () => {
    const despesa: NovaDespesa = {
      nomeProduto: 'Notebook',
      categoria: 'eletronicos',
      valor: 90,
      parcelas: 5,
      responsavel: 'Alfredo',
      vencimento: '25/02/2024',
      descricao: 'Novo notebook, parcelado em infinitas vezes',
      situacao: 'Finalizada',
    };
    const resp = await cadastrarDespesa(despesa, 'test04');
    expect(resp).toBe('Cadastro realizado com sucesso');
  });

  test('Criar uma despesa com parcelas contendo as situacoes: Atrasada, Finalizada, Pendente', async () => {
    const despesa: NovaDespesa = {
      nomeProduto: 'Notebook teste',
      categoria: 'eletronicos',
      valor: 90,
      parcelas: 5,
      responsavel: 'Alfredo',
      vencimento: '31/03/2024',
      descricao: 'Novo notebook, parcelado em infinitas vezes',
      atrasada: 1,
      pendente: 2,
      finalizada: 2,
      situacao: 'Finalizada',
    };
    await cadastrarDespesa(despesa, 'test01');
    const atrasada = await DespesaModel.find({
      nomeProduto: 'Notebook teste',
      situacao: 'Atrasada',
      idComumParcelas: 'test01',
    });
    const finalizada = await DespesaModel.find({
      nomeProduto: 'Notebook teste',
      situacao: 'Finalizada',
      idComumParcelas: 'test01',
    });
    const pendente = await DespesaModel.find({
      nomeProduto: 'Notebook teste',
      situacao: 'Pendente',
      idComumParcelas: 'test01',
    });

    expect(atrasada.length).toBe(1);
    expect(finalizada.length).toBe(2);
    expect(pendente.length).toBe(2);
  });
});
