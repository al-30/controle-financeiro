import type { ValidateFunction } from 'ajv';
import { AppError } from '../errors/AppError';
import { criarErrosCampos } from './criarErrosCampos';

export function validarDados<T>(validar: ValidateFunction<T>, dados: unknown): T {
  if (!validar(dados)) {
    throw new AppError(400, 'Dados inválidos.', criarErrosCampos(validar.errors ?? []));
  }

  return dados;
}
