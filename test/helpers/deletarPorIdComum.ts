import { DespesaModel } from '../../src/model/despesa.model';

export async function deletarPorIdComum(trecho: string): Promise<void> {
  await DespesaModel.deleteMany({ idComumParcelas: new RegExp(trecho, 'i') });
}
