const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const caminhoArquivo = path.join(__dirname, '../dados/produtos.json');

// 🔍 GET /produtos — retorna todos os produtos
router.get('/', (req, res) => {
  fs.readFile(caminhoArquivo, 'utf8', (err, data) => {
    if (err) return res.status(500).send('Erro ao ler o arquivo.');
    const conteudo = JSON.parse(data);
    const todos = conteudo.categorias.flatMap(c =>
      c.produtos.map(p => ({ ...p, categoria: c.nome }))
    );
    res.status(200).json(todos);
  });
});

// 🔍 GET /produtos/:id — retorna produto por ID
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  fs.readFile(caminhoArquivo, 'utf8', (err, data) => {
    if (err) return res.status(500).send('Erro ao ler o arquivo.');
    const conteudo = JSON.parse(data);
    for (const cat of conteudo.categorias) {
      const produto = cat.produtos.find(p => p.id === id);
      if (produto) return res.status(200).json({ ...produto, categoria: cat.nome });
    }
    res.status(404).json({ erro: 'Produto não encontrado.' });
  });
});

module.exports = router;
