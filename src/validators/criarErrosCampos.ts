import type { ErrorObject } from 'ajv';
import type { ErroCampo } from '../errors/AppError';

const TIPOS: Record<string, string> = {
  string: 'um texto',
  number: 'um número',
  integer: 'um número inteiro',
  object: 'um objeto JSON',
};

function criarMensagem({ keyword, params }: ErrorObject): string {
  switch (keyword) {
    case 'required':
      return 'É obrigatório.';
    case 'type':
      return `Deve ser ${TIPOS[String(params.type)] ?? String(params.type)}.`;
    case 'minLength':
      return 'Não pode ser vazio.';
    case 'minimum':
      return `Deve ser no mínimo ${String(params.limit)}.`;
    case 'maximum':
      return `Deve ser no máximo ${String(params.limit)}.`;
    case 'enum':
      return `Deve ser um destes valores: ${String(params.allowedValues)}.`;
    case 'format':
      return 'Deve ser uma data válida no formato dd/mm/aaaa.';
    default:
      return 'Valor inválido.';
  }
}

export function criarErrosCampos(erros: ErrorObject[]): ErroCampo[] {
  return erros.map((erro) => ({
    campo:
      erro.keyword === 'required'
        ? String(erro.params.missingProperty)
        : erro.instancePath.slice(1) || 'body',
    mensagem: criarMensagem(erro),
  }));
}
