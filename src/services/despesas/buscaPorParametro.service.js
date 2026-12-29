const { DespesaModel } = require('../../model/despesa.model');

const buscaPorParametro = async (parametro) => {
  return await DespesaModel.find(parametro).sort('vencimento');
};
module.exports = buscaPorParametro;
