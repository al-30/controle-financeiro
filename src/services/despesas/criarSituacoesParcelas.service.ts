import type { SituacaoDespesa } from '../../types/despesa';

function repetirSituacao(situacao: SituacaoDespesa, quantidade: number): SituacaoDespesa[] {
  return Array.from({ length: quantidade }, () => situacao);
}

export function criarSituacoesParcelas(
  atrasada = 0,
  finalizada = 0,
  pendente = 0,
): SituacaoDespesa[] {
  return [
    ...repetirSituacao('Atrasada', atrasada),
    ...repetirSituacao('Finalizada', finalizada),
    ...repetirSituacao('Pendente', pendente),
  ];
}
