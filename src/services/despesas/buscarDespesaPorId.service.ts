import type { HydratedDocument } from 'mongoose';
import { DespesaModel } from '../../model/despesa.model';
import type { Despesa } from '../../types/despesa';

export async function buscarDespesaPorId(id: string): Promise<HydratedDocument<Despesa> | null> {
  return DespesaModel.findById(id);
}
