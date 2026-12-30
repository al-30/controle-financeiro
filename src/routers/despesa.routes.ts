import { Router } from 'express';
import {
  buscarPorId,
  cadastrar,
  deletarPorId,
  listar,
  deletarTodas,
} from '../controllers/despesa.controller';
import { validarBody } from '../middleware/validarBody.middleware';
import { validarNovaDespesa } from '../validators/novaDespesa.validator';

export const despesaRouter = Router();

despesaRouter.post('/', validarBody(validarNovaDespesa), cadastrar);
despesaRouter.get('/', listar);
despesaRouter.get('/:id', buscarPorId);
despesaRouter.delete('/', deletarTodas);
despesaRouter.delete('/:id', deletarPorId);
