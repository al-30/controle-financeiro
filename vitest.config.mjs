import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    execArgv: ['--import', 'tsx'],
    fileParallelism: false,
    env: {
      URL_DB: process.env.URL_DB_TEST ?? 'mongodb://127.0.0.1:27017/controle-financeiro-test',
    },
  },
});
