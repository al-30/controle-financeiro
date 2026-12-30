import { DespesaModel } from '../../model/despesa.model';

export async function deletarDespesaPorId(id: string): Promise<boolean | null> {
  const { deletedCount } = await DespesaModel.deleteOne({ _id: id });

  return deletedCount === 1 ? true : null;
}
