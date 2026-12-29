import { randomUUID } from 'node:crypto';
import { DespesaModel } from '../../model/despesa.model';
import type { NovaDespesa } from '../../types/despesa';
import { criarParcelas } from './criarParcelas.service';

export async function cadastrarDespesa(
  novaDespesa: NovaDespesa,
  idComumParcelas: string = randomUUID(),
): Promise<string> {
  await DespesaModel.insertMany(criarParcelas(novaDespesa, idComumParcelas));
  return 'Cadastro realizado com sucesso';
}
