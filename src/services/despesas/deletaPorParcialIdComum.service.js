const { DespesaModel } = require('../../model/despesa.model');

const deletaPorParcialIdComum = async (idComum) => {
  return await DespesaModel.deleteMany({ idComumParcelas: new RegExp(idComum, 'i') });
};

module.exports = deletaPorParcialIdComum;
