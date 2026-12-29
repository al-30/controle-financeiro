const { DespesaModel } = require('../../model/despesa.model');
const criaParcelas = require('./criaParcelas.service');

async function cadastrarDespesa(body, idComumParcelas = '') {
  let parcelas = criaParcelas(body, idComumParcelas);

  try {
    await DespesaModel.insertMany(parcelas);
    return 'Cadastro realizado com sucesso';
  } catch (error) {
    throw error;
  }
}

module.exports = cadastrarDespesa;
