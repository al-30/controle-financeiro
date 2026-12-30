import type { RequestHandler } from 'express';
import { isObjectIdOrHexString } from 'mongoose';
import { AppError } from '../errors/AppError';
import { buscarDespesaPorId } from '../services/despesas/buscarDespesaPorId.service';
import { buscarDespesas } from '../services/despesas/buscarDespesas.service';
import { cadastrarDespesa } from '../services/despesas/cadastrarDespesa.service';
import { deletarTodasDespesas } from '../services/despesas/deletarTodasDespesas.service';
import type { Despesa, NovaDespesa } from '../types/despesa';
import type { RespostaMensagem } from '../types/respostaMensagem';
import { criarParametrosBusca } from '../util/criarParametrosBusca';
import { validarFiltrosDespesa } from '../validators/filtrosDespesa.validator';
import { validarDados } from '../validators/validarDados';
import { deletarDespesaPorId } from '../services/despesas/deletarDespesaPorId.service';

type SemParametros = Record<string, never>;

export const cadastrar: RequestHandler<SemParametros, RespostaMensagem, NovaDespesa> = async (
  req,
  res,
) => {
  const message = await cadastrarDespesa(req.body);
  res.status(201).json({ message });
};

export const listar: RequestHandler<SemParametros, Despesa[], unknown> = async (req, res) => {
  const dados: unknown = Object.assign({}, req.body, req.query);
  const filtros = validarDados(validarFiltrosDespesa, dados);
  res.status(200).json(await buscarDespesas(criarParametrosBusca(filtros)));
};

export const buscarPorId: RequestHandler<{ id: string }, Despesa> = async (req, res) => {
  const { id } = req.params;
  if (!isObjectIdOrHexString(id)) throw new AppError(400, 'Id inválido.');

  const despesa = await buscarDespesaPorId(id);
  if (!despesa) throw new AppError(404, 'Despesa não encontrada.');

  res.status(200).json(despesa);
};

export const deletarTodas: RequestHandler<SemParametros, RespostaMensagem> = async (_req, res) => {
  await deletarTodasDespesas();
  res.status(200).json({ message: 'Despesas deletadas com sucesso' });
};

export const deletarPorId: RequestHandler<{ id: string }, RespostaMensagem> = async (req, res) => {
  const { id } = req.params;
  if (!isObjectIdOrHexString(id)) throw new AppError(400, 'Id inválido.');

  const despesa = await deletarDespesaPorId(id);
  if (!despesa) throw new AppError(404, 'Despesa não encontrada.');

  res.status(200).json({ message: 'Despesa deletada com sucesso' });
};
