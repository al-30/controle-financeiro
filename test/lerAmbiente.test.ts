import { describe, expect, test } from 'vitest';
import { lerAmbiente } from '../src/config/lerAmbiente';

describe('Leitura das variaveis de ambiente', () => {
  test('le a porta e a url do banco', () => {
    expect(lerAmbiente({ PORT: '4000', URL_DB: 'mongodb://banco' })).toEqual({
      porta: 4000,
      urlBanco: 'mongodb://banco',
    });
  });

  test('usa a porta 3000 quando PORT nao e informada', () => {
    expect(lerAmbiente({ URL_DB: 'mongodb://banco' }).porta).toBe(3000);
  });

  test.each(['abc', '0', '70000'])('recusa a porta %s', (PORT) => {
    expect(() => lerAmbiente({ PORT, URL_DB: 'mongodb://banco' })).toThrow('PORT');
  });

  test('exige a url do banco', () => {
    expect(() => lerAmbiente({})).toThrow('URL_DB');
  });
});
