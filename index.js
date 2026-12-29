require('dotenv').config();

const express = require('express');
const app = express();

const connectdb = require('./src/db/connectDB.js');
const { registrarRotas } = require('./src/routers/index.routes');
const { tratarErros, tratarRotaInexistente } = require('./src/middleware/tratarErros.middleware');

app.use(express.json());

async function main() {
  registrarRotas(app);
  app.use(tratarRotaInexistente);
  app.use(tratarErros);
  await connectdb();
  app.listen(process.env.PORT, () => console.log(`Servidor online!`));
}
main();
