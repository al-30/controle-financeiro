import type { ValidateFunction } from 'ajv';
import type { RequestHandler } from 'express';
import { validarDados } from '../validators/validarDados';

type Parametros = Record<string, string | string[]>;

export function validarBody<T>(
  validar: ValidateFunction<T>,
): RequestHandler<Parametros, unknown, T> {
  return (req, _res, next) => {
    req.body = validarDados(validar, req.body);
    next();
  };
}
