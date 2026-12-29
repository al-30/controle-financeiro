import { lerAmbiente } from '../../src/config/lerAmbiente';
import { conectarBanco } from '../../src/db/conectarBanco';

export async function conectarBancoTeste(): Promise<void> {
  await conectarBanco(lerAmbiente(process.env).urlBanco);
}
