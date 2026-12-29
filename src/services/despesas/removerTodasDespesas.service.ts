import { DespesaModel } from '../../model/despesa.model';

export async function removerTodasDespesas(): Promise<number> {
  const { deletedCount } = await DespesaModel.deleteMany({});
  return deletedCount;
}
