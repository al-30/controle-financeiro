export interface Ambiente {
  porta: number;
  urlBanco: string;
}

export function lerAmbiente(variaveis: NodeJS.ProcessEnv): Ambiente {
  const { PORT = '3000', URL_DB } = variaveis;
  const porta = Number(PORT);

  if (!Number.isInteger(porta) || porta < 1 || porta > 65535) {
    throw new Error('A variável PORT deve ser um número entre 1 e 65535.');
  }

  if (!URL_DB) throw new Error('A variável URL_DB é obrigatória.');

  return { porta, urlBanco: URL_DB };
}
