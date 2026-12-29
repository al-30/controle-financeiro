import { Router } from 'express';
import { buscarPorId, cadastrar, listar, removerTodas } from '../controllers/despesa.controller';
import { validarBody } from '../middleware/validarBody.middleware';
import { validarNovaDespesa } from '../validators/novaDespesa.validator';

export const despesaRouter = Router();

despesaRouter.post('/', validarBody(validarNovaDespesa), cadastrar);
despesaRouter.get('/', listar);
despesaRouter.get('/:id', buscarPorId);
despesaRouter.delete('/', removerTodas);
