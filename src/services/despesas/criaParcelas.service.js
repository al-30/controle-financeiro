const { randomUUID } = require('node:crypto');
const { criarData } = require('../../util/criarData');
const { calcularDataFutura } = require('../../util/calcularDataFutura');
const arraySituacaoParcela = require('./arraySituacaoParcela.service');

function criaParcelas(body, idComum) {
  if (idComum === '') {
    idComum = randomUUID();
  }
  const todasParcelas = [];
  const { vencimento, atrasada, finalizada, pendente, parcelas, situacao } = body;
  const situacaoParcela = arraySituacaoParcela(atrasada, finalizada, pendente);
  const [diaInicio] = vencimento.split('/');
  let dataFormatada = criarData(vencimento);

   for (let i = 1; i <= parcelas; i++) {
    let situacaoAtualizada = situacaoParcela[i - 1];

    let parcela = { ...body, idComumParcelas: idComum };
    parcela.parcelas = i;
    parcela.vencimento = dataFormatada;
    parcela.situacao = situacaoAtualizada !== undefined ? situacaoAtualizada : situacao;
    todasParcelas.push(parcela);
    dataFormatada = calcularDataFutura(dataFormatada, Number(diaInicio));
  }
  return todasParcelas;
}

module.exports = criaParcelas;
