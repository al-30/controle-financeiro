import type { HydratedDocument } from 'mongoose';
import { DespesaModel } from '../../model/despesa.model';
import type { ConsultaDespesa, Despesa } from '../../types/despesa';

export async function buscarDespesas(
  consulta: ConsultaDespesa,
): Promise<HydratedDocument<Despesa>[]> {
  return DespesaModel.find(consulta).sort('vencimento');
}
