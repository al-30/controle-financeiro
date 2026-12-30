# Controle Financeiro

API REST para cadastrar e consultar despesas, com geração automática de parcelas.

Ao cadastrar uma compra parcelada, a API cria um registro para cada parcela, com o vencimento de cada mês e a situação correspondente. Quando o mês não tem o dia escolhido, o vencimento vai para o último dia: uma compra que vence em 31/01 terá a segunda parcela em 28/02 ou 29/02.

## Tecnologias

- **Node.js** e **TypeScript**
- **Express 5**
- **MongoDB** com **Mongoose 9**
- **Ajv** para validação dos dados
- **Vitest** para testes automatizados
- **Docker** para o banco de dados

## Como rodar

Você precisa do [Node.js 24](https://nodejs.org) e do [Docker](https://www.docker.com).

```bash
git clone https://github.com/al-30/controle-financeiro.git
cd controle-financeiro
npm install
cp .env.example .env
docker compose up -d
npm run dev
```

A API fica disponível em `http://localhost:3000`.

### Variáveis de ambiente

| Variável | Descrição                     | Obrigatória |
| -------- | ----------------------------- | ----------- |
| `URL_DB` | Endereço do MongoDB           | Sim         |
| `PORT`   | Porta da API (padrão: `3000`) | Não         |

### Comandos

| Comando             | O que faz                        |
| ------------------- | -------------------------------- |
| `npm run dev`       | Sobe a API e recarrega ao salvar |
| `npm run build`     | Gera o JavaScript em `dist`      |
| `npm start`         | Roda a versão gerada pelo build  |
| `npm test`          | Roda os testes                   |
| `npm run typecheck` | Confere os tipos                 |
| `npm run format`    | Formata o código                 |

Os testes precisam do MongoDB no ar e usam um banco separado, `controle-financeiro-test`.

## Rotas

| Método   | Rota           | Descrição                                     |
| -------- | -------------- | --------------------------------------------- |
| `POST`   | `/despesa`     | Cadastra uma despesa e suas parcelas          |
| `GET`    | `/despesa`     | Lista as despesas por vencimento, com filtros |
| `GET`    | `/despesa/:id` | Busca uma despesa                             |
| `DELETE` | `/despesa`     | Deleta **todas** as despesas                  |
| `DELETE` | `/despesa/:id` | Deleta uma despesa                            |

### Cadastrar uma despesa

`POST /despesa`

```json
{
  "nomeProduto": "Notebook",
  "categoria": "eletronicos",
  "valor": 350,
  "responsavel": "Alfredo",
  "descricao": "Notebook para estudos",
  "vencimento": "31/01/2027",
  "parcelas": 3,
  "finalizada": 1
}
```

| Campo                                | Tipo    | Descrição                                                    |
| ------------------------------------ | ------- | ------------------------------------------------------------ |
| `nomeProduto`                        | texto   | Obrigatório                                                  |
| `categoria`                          | texto   | Obrigatório                                                  |
| `valor`                              | número  | Obrigatório. Valor de cada parcela                           |
| `responsavel`                        | texto   | Obrigatório                                                  |
| `descricao`                          | texto   | Obrigatório                                                  |
| `vencimento`                         | texto   | Obrigatório. Vencimento da primeira parcela, em `dd/mm/aaaa` |
| `parcelas`                           | inteiro | Quantidade de parcelas, de 1 a 420 (padrão: 1)               |
| `situacao`                           | texto   | `Pendente` (padrão), `Atrasada` ou `Finalizada`              |
| `atrasada`, `finalizada`, `pendente` | inteiro | Quantas parcelas começam em cada situação, nesta ordem       |

O exemplo acima cria três parcelas: a primeira `Finalizada` e as outras `Pendente`.

### Filtrar despesas

`GET /despesa?situacao=Pendente,Atrasada&dataInicio=2027-02-01&dataFim=2027-03-31`

| Filtro                                 | Descrição                                 |
| -------------------------------------- | ----------------------------------------- |
| `situacao`, `categoria`, `responsavel` | Um ou mais valores, separados por vírgula |
| `dataInicio`, `dataFim`                | Período de vencimento, em `aaaa-mm-dd`    |
| `idComumParcelas`                      | Todas as parcelas de uma mesma compra     |

Resposta, reduzida a uma despesa:

```json
[
  {
    "_id": "6b30396ce9f1cf2ebb8cf70a",
    "nomeProduto": "Notebook",
    "categoria": "eletronicos",
    "valor": 350,
    "parcelas": 2,
    "responsavel": "Alfredo",
    "vencimento": "2027-02-28T00:00:00.000Z",
    "descricao": "Notebook para estudos",
    "situacao": "Pendente",
    "idComumParcelas": "61e925eb-de2e-4025-baa6-1a98e78c6128"
  }
]
```

Na resposta, `parcelas` é o número daquela parcela.

### Erros

Os erros são sempre devolvidos em JSON. Na validação, cada campo com problema é informado:

```json
{
  "message": "Dados inválidos.",
  "erros": [{ "campo": "parcelas", "mensagem": "Deve ser no mínimo 1." }]
}
```

| Status | Quando acontece                |
| ------ | ------------------------------ |
| `400`  | Dados, filtros ou id inválidos |
| `404`  | Despesa ou rota não encontrada |
| `500`  | Erro inesperado                |

## Arquitetura

O projeto é organizado em camadas, e cada uma só chama a seguinte:

```
rota → middleware → controller → service → model
```

| Pasta             | Responsabilidade                                 |
| ----------------- | ------------------------------------------------ |
| `src/routers`     | Liga cada endereço à sua função                  |
| `src/middleware`  | Validação do corpo e tratamento central de erros |
| `src/controllers` | Lê a requisição e monta a resposta               |
| `src/services`    | Regras de negócio                                |
| `src/model`       | Acesso ao MongoDB                                |
| `src/validators`  | Regras de validação dos dados                    |
| `src/types`       | Tipos compartilhados                             |
