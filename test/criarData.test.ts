import { describe, expect, test } from 'vitest';
import { criarData } from '../src/util/criarData';

describe('Criacao de data', () => {
  test('Cria data', () => {
    const data = '31/12/2023';
    const dataCriada = criarData(data);
    expect(dataCriada).toBeDefined();
  });
});
