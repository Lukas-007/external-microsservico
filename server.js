const express = require('express');
const app = express();
const port = 3000;

const estados = [
  { sigla: 'AC', nome: 'Acre' },
  { sigla: 'AL', nome: 'Alagoas' },
  { sigla: 'AM', nome: 'Amazonas' },
  { sigla: 'BA', nome: 'Bahia' },
  { sigla: 'DF', nome: 'Distrito Federal' },
  { sigla: 'SP', nome: 'São Paulo' },
  { sigla: 'RJ', nome: 'Rio de Janeiro' },
  { sigla: 'MG', nome: 'Minas Gerais' }
];

app.get('/external', (req, res) => {
  res.json(estados);
});

app.listen(port, () => {
  console.log(`Mock rodando em http://localhost:${port}`);
});
