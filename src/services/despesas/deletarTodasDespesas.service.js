const { DespesaModel } = require('../../model/despesa.model');

const deletarTodasDespesas = async () => {
  return await DespesaModel.deleteMany({});
};
module.exports = deletarTodasDespesas;
