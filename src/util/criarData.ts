import { isDataBr } from './isDataBr';

export function criarData(dataVencimento: string): Date | undefined {
  if (!isDataBr(dataVencimento)) return undefined;

  const [dia, mes, ano] = dataVencimento.split('/');
  return new Date(`${ano}-${mes}-${dia}`);
}
