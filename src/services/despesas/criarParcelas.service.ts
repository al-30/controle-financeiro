import { AppError } from '../../errors/appErrors';
import type { Despesa, NovaDespesa } from '../../types/despesa';
import { calcularDataFutura } from '../../util/calcularDataFutura';
import { criarData } from '../../util/criarData';
import { criarSituacoesParcelas } from './criarSituacoesParcelas.service';

export function criarParcelas(novaDespesa: NovaDespesa, idComumParcelas: string): Despesa[] {
  const {
    vencimento: primeiroVencimento,
    parcelas: totalParcelas = 1,
    situacao: situacaoPadrao = 'Pendente',
    atrasada,
    finalizada,
    pendente,
    ...dadosComuns
  } = novaDespesa;

  const dataInicial = criarData(primeiroVencimento);
  if (!dataInicial) throw new AppError(400, 'Data de vencimento inválida.');

  const diaInicio = Number(primeiroVencimento.split('/')[0]);
  const situacoes = criarSituacoesParcelas(atrasada, finalizada, pendente);
  const parcelas: Despesa[] = [];
  let vencimento = dataInicial;

  for (let numero = 1; numero <= totalParcelas; numero++) {
    parcelas.push({
      ...dadosComuns,
      parcelas: numero,
      vencimento,
      situacao: situacoes[numero - 1] ?? situacaoPadrao,
      idComumParcelas,
    });
    vencimento = calcularDataFutura(vencimento, diaInicio);
  }

  return parcelas;
}
