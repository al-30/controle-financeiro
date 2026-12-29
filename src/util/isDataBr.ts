import type { DataBr } from '../types/despesa';

export function isDataBr(valor: unknown): valor is DataBr {
  if (typeof valor !== 'string') return false;

  const partes = valor.split('/').map(Number);
  const [dia, mes, ano] = partes;

  if (partes.length !== 3 || dia === undefined || mes === undefined || ano === undefined) {
    return false;
  }

  return dia > 0 && dia <= 31 && mes >= 1 && mes <= 12 && ano > 0;
}
