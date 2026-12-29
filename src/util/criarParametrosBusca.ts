import type { ConsultaDespesa, FiltrosDespesa } from '../types/despesa';
import { isSituacaoDespesa } from './isSituacaoDespesa';

export function criarParametrosBusca(filtros: FiltrosDespesa): ConsultaDespesa {
  const { situacao, categoria, responsavel, dataInicio, dataFim, idComumParcelas } = filtros;
  const consulta: ConsultaDespesa = {};

  if (situacao) consulta.situacao = { $in: situacao.split(',').filter(isSituacaoDespesa) };
  if (categoria) consulta.categoria = { $in: categoria.split(',') };
  if (responsavel) consulta.responsavel = { $in: responsavel.split(',') };

  if (dataInicio || dataFim) {
    consulta.vencimento = {
      ...(dataInicio && { $gte: dataInicio }),
      ...(dataFim && { $lte: dataFim }),
    };
  }

  if (idComumParcelas !== undefined) consulta.idComumParcelas = idComumParcelas;

  return consulta;
}
