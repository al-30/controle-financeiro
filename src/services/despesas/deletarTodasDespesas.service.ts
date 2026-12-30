import { DespesaModel } from '../../model/despesa.model';

export async function deletarTodasDespesas(): Promise<number> {
  const { deletedCount } = await DespesaModel.deleteMany({});
  return deletedCount;
}
