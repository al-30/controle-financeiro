export const SITUACOES = ['Pendente', 'Atrasada', 'Finalizada'] as const;

export type SituacaoDespesa = (typeof SITUACOES)[number];

export type DataBr = `${number}/${number}/${number}`;

export type DataIso = `${number}-${number}-${number}`;

export interface Despesa {
  nomeProduto: string;
  categoria: string;
  valor: number;
  parcelas: number;
  responsavel: string;
  vencimento: Date;
  descricao: string;
  situacao: SituacaoDespesa;
  idComumParcelas: string;
}

export interface NovaDespesa extends Pick<
  Despesa,
  'nomeProduto' | 'categoria' | 'valor' | 'responsavel' | 'descricao'
> {
  vencimento: DataBr;
  parcelas?: number;
  situacao?: SituacaoDespesa;
  atrasada?: number;
  finalizada?: number;
  pendente?: number;
}

export interface FiltrosDespesa {
  situacao?: string;
  categoria?: string;
  responsavel?: string;
  dataInicio?: DataIso;
  dataFim?: DataIso;
  idComumParcelas?: string;
}

export interface ConsultaDespesa {
  situacao?: { $in: SituacaoDespesa[] };
  categoria?: { $in: string[] };
  responsavel?: { $in: string[] };
  vencimento?: { $gte?: DataIso; $lte?: DataIso };
  idComumParcelas?: string;
}
