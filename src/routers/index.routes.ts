import type { Express } from 'express';
import { despesaRouter } from './despesa.routes';

export function registrarRotas(app: Express): void {
  app.use('/despesa', despesaRouter);
}
