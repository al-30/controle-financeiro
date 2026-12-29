import { SITUACOES, type SituacaoDespesa } from '../types/despesa';

export function isSituacaoDespesa(valor: unknown): valor is SituacaoDespesa {
  return SITUACOES.some((situacao) => situacao === valor);
}
