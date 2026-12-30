import mongoose from 'mongoose';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { buscarDespesas } from '../src/services/despesas/buscarDespesas.service';
import { cadastrarDespesa } from '../src/services/despesas/cadastrarDespesa.service';
import { deletarTodasDespesas } from '../src/services/despesas/deletarTodasDespesas.service';
import type { NovaDespesa } from '../src/types/despesa';
import { conectarBancoTeste } from './helpers/conectarBancoTeste';

describe('verifica se das despesas estao chegando ordenadas ', () => {
  beforeAll(async () => {
    await conectarBancoTeste();
    const item1: NovaDespesa = {
      nomeProduto: 'Celular',
      categoria: 'eletronicos',
      valor: 200,
      parcelas: 10,
      responsavel: 'Alfredo,Ana',
      vencimento: '03/01/2024',
      descricao: 'teste de parcelamento',
      situacao: 'Pendente',
    };
    const item2: NovaDespesa = {
      nomeProduto: 'Teclado',
      categoria: 'eletronicos',
      valor: 200,
      parcelas: 10,
      responsavel: 'Alfredo,Ana',
      vencimento: '03/01/2023',
      descricao: 'teste de parcelamento',
      situacao: 'Pendente',
    };
    await cadastrarDespesa(item1, '5');
    await cadastrarDespesa(item2, '10');
  });
  afterAll(async () => {
    await deletarTodasDespesas();
    await mongoose.disconnect();
  });

  test('Ordenadas por vencimento', async () => {
    const response = await buscarDespesas({ situacao: { $in: ['Pendente'] } });
    const ordenadoPeloDB = response.map((item) => item.vencimento);
    const exemploOrdenado = response
      .map((item) => item.vencimento)
      .sort((a, b) => a.getTime() - b.getTime());
    expect(ordenadoPeloDB).toEqual(exemploOrdenado);
  });
});
