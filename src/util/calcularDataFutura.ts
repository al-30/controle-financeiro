export function calcularDataFutura(atual: Date, diaInicio: number): Date {
  const dataFutura = new Date(atual);
  dataFutura.setUTCMonth(atual.getUTCMonth() + 1);
  dataFutura.setUTCDate(diaInicio);

  const dataFuturaExcedeUmMes = dataFutura.getUTCMonth() - atual.getUTCMonth() > 1;

  if (dataFuturaExcedeUmMes) {
    dataFutura.setUTCMonth(atual.getUTCMonth() + 1);
    dataFutura.setUTCDate(0);
  }

  return dataFutura;
}
