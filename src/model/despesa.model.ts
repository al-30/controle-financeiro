import { model, Schema } from 'mongoose';
import { SITUACOES, type Despesa } from '../types/despesa';

const despesaSchema = new Schema<Despesa>(
  {
    nomeProduto: { type: String, required: true },
    categoria: { type: String, required: true },
    valor: { type: Number, required: true },
    parcelas: { type: Number, default: 1 },
    responsavel: { type: String, required: true },
    vencimento: { type: Date, required: true },
    descricao: { type: String, required: true },
    situacao: { type: String, enum: SITUACOES, default: 'Pendente' },
    idComumParcelas: { type: String, required: true },
  },
  { versionKey: false },
);

export const DespesaModel = model<Despesa>('controleFinanceiro', despesaSchema);
