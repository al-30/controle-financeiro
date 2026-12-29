export interface ErroCampo {
  campo: string;
  mensagem: string;
}

export class AppError extends Error {
  constructor(
    readonly statusCode: number,
    message: string,
    readonly erros: ErroCampo[] = [],
  ) {
    super(message);
    this.name = 'AppError';
  }
}
