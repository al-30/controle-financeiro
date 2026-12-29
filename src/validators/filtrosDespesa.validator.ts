import { Ajv } from 'ajv';
import type { FiltrosDespesa } from '../types/despesa';
import { isDataIso } from '../util/isDataIso';
import { isSituacaoDespesa } from '../util/isSituacaoDespesa';

const ajv = new Ajv({ allErrors: true });
ajv.addFormat('data-iso', isDataIso);
ajv.addFormat('lista-situacoes', (valor: string) => valor.split(',').every(isSituacaoDespesa));

const texto = { type: 'string', minLength: 1 };
const dataIso = { type: 'string', format: 'data-iso' };

const propriedades = {
  situacao: { type: 'string', format: 'lista-situacoes' },
  categoria: texto,
  responsavel: texto,
  dataInicio: dataIso,
  dataFim: dataIso,
  idComumParcelas: texto,
} satisfies Record<keyof FiltrosDespesa, object>;

export const validarFiltrosDespesa = ajv.compile<FiltrosDespesa>({
  type: 'object',
  properties: propriedades,
  additionalProperties: false,
});
