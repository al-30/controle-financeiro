import { Ajv } from 'ajv';
import { SITUACOES, type NovaDespesa } from '../types/despesa';
import { isDataBr } from '../util/isDataBr';

const MAXIMO_PARCELAS = 420;

const ajv = new Ajv({ allErrors: true, removeAdditional: true });
ajv.addFormat('data-br', isDataBr);

const texto = { type: 'string', minLength: 1 };
const quantidade = { type: 'integer', minimum: 0, maximum: MAXIMO_PARCELAS };

const propriedades = {
  nomeProduto: texto,
  categoria: texto,
  valor: { type: 'number' },
  responsavel: texto,
  descricao: texto,
  vencimento: { type: 'string', format: 'data-br' },
  parcelas: { type: 'integer', minimum: 1, maximum: MAXIMO_PARCELAS },
  situacao: { type: 'string', enum: SITUACOES },
  atrasada: quantidade,
  finalizada: quantidade,
  pendente: quantidade,
} satisfies Record<keyof NovaDespesa, object>;

const obrigatorios = [
  'nomeProduto',
  'categoria',
  'valor',
  'responsavel',
  'descricao',
  'vencimento',
] satisfies (keyof NovaDespesa)[];

export const validarNovaDespesa = ajv.compile<NovaDespesa>({
  type: 'object',
  properties: propriedades,
  required: obrigatorios,
  additionalProperties: false,
});
