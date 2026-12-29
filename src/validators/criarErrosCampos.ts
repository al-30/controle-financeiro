import type { ErrorObject } from 'ajv';
import type { ErroCampo } from '../errors/AppError';
import { SITUACOES } from '../types/despesa';

const TIPOS: Record<string, string> = {
  string: 'um texto',
  number: 'um número',
  integer: 'um número inteiro',
  object: 'um objeto JSON',
};

const FORMATOS: Record<string, string> = {
  'data-br': 'Deve ser uma data válida no formato dd/mm/aaaa.',
  'data-iso': 'Deve ser uma data válida no formato aaaa-mm-dd.',
  'lista-situacoes': `Deve conter apenas estes valores, separados por vírgula: ${SITUACOES.join(', ')}.`,
};

const MENSAGEM_PADRAO = 'Valor inválido.';

function criarMensagem({ keyword, params }: ErrorObject): string {
  switch (keyword) {
    case 'required':
      return 'É obrigatório.';
    case 'additionalProperties':
      return 'Campo desconhecido.';
    case 'type':
      return `Deve ser ${TIPOS[String(params.type)] ?? String(params.type)}.`;
    case 'minLength':
      return 'Não pode ser vazio.';
    case 'minimum':
      return `Deve ser no mínimo ${String(params.limit)}.`;
    case 'maximum':
      return `Deve ser no máximo ${String(params.limit)}.`;
    case 'enum':
      return `Deve ser um destes valores: ${String(params.allowedValues).replaceAll(',', ', ')}.`;
    case 'format':
      return FORMATOS[String(params.format)] ?? MENSAGEM_PADRAO;
    default:
      return MENSAGEM_PADRAO;
  }
}

function buscarCampo({ keyword, params, instancePath }: ErrorObject): string {
  switch (keyword) {
    case 'required':
      return String(params.missingProperty);
    case 'additionalProperties':
      return String(params.additionalProperty);
    default:
      return instancePath.slice(1) || 'body';
  }
}

export function criarErrosCampos(erros: ErrorObject[]): ErroCampo[] {
  return erros.map((erro) => ({ campo: buscarCampo(erro), mensagem: criarMensagem(erro) }));
}
