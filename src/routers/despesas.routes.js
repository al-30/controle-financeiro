const despesasControllers = require('../controllers/despesasController.js');
const { validarBody } = require('../middleware/validarBody.middleware');
const { validarNovaDespesa } = require('../validators/novaDespesa.validator');
const despesa = require('express').Router();

despesa.post('/', validarBody(validarNovaDespesa), despesasControllers.create);
despesa.get('/', despesasControllers.getDespesas);
despesa.delete('/', despesasControllers.deleteAll);

module.exports = despesa;
