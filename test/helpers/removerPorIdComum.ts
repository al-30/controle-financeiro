import { DespesaModel } from '../../src/model/despesa.model';

export async function removerPorIdComum(trecho: string): Promise<void> {
  await DespesaModel.deleteMany({ idComumParcelas: new RegExp(trecho, 'i') });
}
