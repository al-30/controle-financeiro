import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    // Permite que arquivos .js carreguem arquivos .ts durante a migracao.
    execArgv: ['--import', 'tsx'],
    // Os testes compartilham o mesmo banco, entao rodam um arquivo por vez.
    fileParallelism: false,
    env: {
      // Banco exclusivo dos testes: alguns deles apagam todas as despesas.
      URL_DB: process.env.URL_DB_TEST ?? 'mongodb://127.0.0.1:27017/controle-financeiro-test',
    },
  },
});
