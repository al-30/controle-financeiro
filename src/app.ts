import express, { type Express } from 'express';
import { tratarErros, tratarRotaInexistente } from './middleware/tratarErros.middleware';
import { registrarRotas } from './routers/index.routes';

export function criarApp(): Express {
  const app = express();

  app.use(express.json());
  registrarRotas(app);
  app.use(tratarRotaInexistente);
  app.use(tratarErros);

  return app;
}
