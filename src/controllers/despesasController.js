const { buscarDespesas } = require('../services/despesas/buscarDespesas.service.js');
const { cadastrarDespesa } = require('../services/despesas/cadastrarDespesa.service.js');
const { removerTodasDespesas } = require('../services/despesas/removerTodasDespesas.service.js');
const { criarParametrosBusca } = require('../util/criarParametrosBusca.js');
const { isDataBr } = require('../util/isDataBr.js');

const despesasControllers = {
  create: async (req, res) => {
    try {
      if (!isDataBr(req.body.vencimento)) {
        return res
          .status(400)
          .send('Data inválida. Insira data no formato "dd/mm/aaaa"');
      } else {
        const response = await cadastrarDespesa(req.body);
        return res.status(201).json({ response });
      }
    } catch (error) {
      return res
        .status(500)
        .send(`Não foi possivel criar despesas. ${error.message}`);
    }
  },

  getDespesas: async (req, res) => {
    try {
      const parametros = criarParametrosBusca(req.body ?? {});
      const response = await buscarDespesas(parametros);
      return res.status(200).json(response);
    } catch (error) {
      return res
        .status(500)
        .send(`Não foi possível realizar a operação: ${error.message}`);
    }
  },

  deleteAll: async (req, res) => {
    try {
      const response = await removerTodasDespesas();
      return res.status(200).send('Arquivos deletados com sucesso');
    } catch (error) {
      return res
        .status(500)
        .send(`Não foi possível realizar a operação: ${error.message}`);
    }
  },
};

module.exports = despesasControllers;
