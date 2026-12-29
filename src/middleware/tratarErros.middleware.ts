import type { ErrorRequestHandler, RequestHandler } from 'express';
import { AppError } from '../errors/AppError';

function isJsonInvalido(erro: unknown): boolean {
  return erro instanceof SyntaxError && 'type' in erro && erro.type === 'entity.parse.failed';
}

export const tratarRotaInexistente: RequestHandler = () => {
  throw new AppError(404, 'Rota não encontrada.');
};

export const tratarErros: ErrorRequestHandler = (erro: unknown, _req, res, next) => {
  if (res.headersSent) {
    next(erro);
    return;
  }

  if (erro instanceof AppError) {
    const { statusCode, message, erros } = erro;
    res.status(statusCode).json(erros.length > 0 ? { message, erros } : { message });
    return;
  }

  if (isJsonInvalido(erro)) {
    res.status(400).json({ message: 'JSON inválido.' });
    return;
  }

  console.error(erro);
  res.status(500).json({ message: 'Erro interno do servidor.' });
};
