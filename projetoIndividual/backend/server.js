const express = require('express');
const app = express();
const port = 3001;

const logger = require('./middlewares/logger');
const produtosPublicos = require('./rotas/produtosPublicos');
const produtosAdmin = require('./rotas/produtosAdmin');
const cors = require('cors');
app.use(cors());

app.use(express.json());
app.use(logger);

// Rotas públicas
app.use('/produtos', produtosPublicos);

// Rotas administrativas protegidas
app.use('/admin/produtos', produtosAdmin);

app.get('/', (req, res) => {
  res.send('Servidor rodando com rotas públicas e administrativas!');
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
