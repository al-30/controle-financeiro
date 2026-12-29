import { once } from 'node:events';
import type { Express } from 'express';

export interface ServidorTeste {
  url: string;
  fechar: () => Promise<void>;
}

export async function iniciarServidor(app: Express): Promise<ServidorTeste> {
  const servidor = app.listen(0, '127.0.0.1');
  await once(servidor, 'listening');

  const endereco = servidor.address();
  if (!endereco || typeof endereco === 'string') throw new Error('Servidor de teste sem porta.');

  return {
    url: `http://127.0.0.1:${endereco.port}`,
    fechar: async () => {
      servidor.close();
      await once(servidor, 'close');
    },
  };
}
