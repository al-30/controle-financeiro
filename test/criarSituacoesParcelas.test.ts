import { describe, expect, test } from 'vitest';
import { criarSituacoesParcelas } from '../src/services/despesas/criarSituacoesParcelas.service';

describe('Array com status das parcelas', () => {
  test('Cria array com os possiveis status das parcelas', () => {
    const situacao = criarSituacoesParcelas(2, 2, 2);
    expect(situacao.length).toBe(6);
  });
});
