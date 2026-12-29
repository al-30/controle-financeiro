import mongoose from 'mongoose';
import { afterAll, describe, expect, test } from 'vitest';
import { conectarBancoTeste } from './helpers/conectarBancoTeste';

describe('Teste de conexao com o banco', () => {
  test('Conexao com DB', async () => {
    await conectarBancoTeste();
    expect(mongoose.connection.readyState).toEqual(1);
  });

  afterAll(async () => {
    await mongoose.disconnect();
  });
});
