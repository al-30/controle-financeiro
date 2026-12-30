import { describe, expect, test } from 'vitest';
import { criarParcelas } from '../src/services/despesas/criarParcelas.service';
import type { NovaDespesa } from '../src/types/despesa';

describe('Criando parcelas de uma despesa', () => {
  test('cria 5 parcelas da mesma compra', () => {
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
    const parcelas = criarParcelas(despesa, '1');
    expect(parcelas.length).toBe(5);
  });

  test('cria 1 parcela pendente quando parcelas e situacao nao sao informadas', () => {
    const despesa: NovaDespesa = {
      nomeProduto: 'Mouse',
      categoria: 'eletronicos',
      valor: 50,
      responsavel: 'Alfredo',
      vencimento: '25/02/2024',
      descricao: 'Compra a vista',
    };
    const parcelas = criarParcelas(despesa, 'teste');
    expect(parcelas).toEqual([
      {
        ...despesa,
        parcelas: 1,
        vencimento: new Date('2024-02-25'),
        situacao: 'Pendente',
        idComumParcelas: 'teste',
      },
    ]);
  });
});
