import type { ValidateFunction } from 'ajv';
import type { RequestHandler } from 'express';
import { AppError } from '../errors/AppError';
import { criarErrosCampos } from '../validators/criarErrosCampos';

type Parametros = Record<string, string | string[]>;

export function validarBody<T>(validar: ValidateFunction<T>): RequestHandler<Parametros, unknown, T> {
  return (req, _res, next) => {
    const body: unknown = req.body;

    if (!validar(body)) {
      throw new AppError(400, 'Dados inválidos.', criarErrosCampos(validar.errors ?? []));
    }

    next();
  };
}
