import { config } from 'dotenv';
import { criarApp } from './src/app';
import { lerAmbiente } from './src/config/lerAmbiente';
import { conectarBanco } from './src/db/conectarBanco';

async function iniciar(): Promise<void> {
  config({ quiet: true });
  const { porta, urlBanco } = lerAmbiente(process.env);

  await conectarBanco(urlBanco);
  console.log('Banco conectado.');

  criarApp().listen(porta, (erro) => {
    if (erro) throw erro;
    console.log(`Servidor online na porta ${porta}.`);
  });
}

iniciar().catch((erro: unknown) => {
  console.error('Não foi possível iniciar a API:', erro instanceof Error ? erro.message : erro);
  process.exit(1);
});
