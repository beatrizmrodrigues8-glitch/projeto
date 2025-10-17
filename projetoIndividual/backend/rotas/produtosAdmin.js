const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const autenticar = require('../middlewares/autenticacao');

const caminhoArquivo = path.join(__dirname, '../dados/produtos.json');

// 🔒 POST /admin/produtos — adicionar produto
router.post('/', autenticar, (req, res) => {
  const { id, descricao, preco, categoria, status = 'disponível' } = req.body;

  fs.readFile(caminhoArquivo, 'utf8', (err, data) => {
    if (err) return res.status(500).send('Erro ao ler o arquivo.');
    const conteudo = JSON.parse(data);
    const cat = conteudo.categorias.find(c => c.nome.toLowerCase() === categoria.toLowerCase());
    if (!cat) return res.status(404).json({ erro: 'Categoria não existe.' });
    if (cat.produtos.find(p => p.id === id)) return res.status(409).json({ erro: 'ID já existe.' });

    const novo = { id, descricao, preco, status };
    cat.produtos.push(novo);

    fs.writeFile(caminhoArquivo, JSON.stringify(conteudo, null, 2), err => {
      if (err) return res.status(500).send('Erro ao salvar.');
      res.status(201).json({ mensagem: 'Produto adicionado!', produto: novo });
    });
  });
});

// 🔒 PUT /admin/produtos/:id — editar produto
router.put('/:id', autenticar, (req, res) => {
  const id = parseInt(req.params.id);
  const { descricao, preco, status } = req.body;

  fs.readFile(caminhoArquivo, 'utf8', (err, data) => {
    if (err) return res.status(500).send('Erro ao ler o arquivo.');
    const conteudo = JSON.parse(data);
    let produto = null;

    for (const cat of conteudo.categorias) {
      const p = cat.produtos.find(p => p.id === id);
      if (p) {
        if (descricao) p.descricao = descricao;
        if (preco) p.preco = preco;
        if (status) p.status = status;
        produto = p;
        break;
      }
    }

    if (!produto) return res.status(404).json({ erro: 'Produto não encontrado.' });

    fs.writeFile(caminhoArquivo, JSON.stringify(conteudo, null, 2), err => {
      if (err) return res.status(500).send('Erro ao salvar.');
      res.status(200).json({ mensagem: 'Produto atualizado!', produto });
    });
  });
});

// 🔒 DELETE /admin/produtos/:id — deletar produto
router.delete('/:id', autenticar, (req, res) => {
  const id = parseInt(req.params.id);

  fs.readFile(caminhoArquivo, 'utf8', (err, data) => {
    if (err) return res.status(500).send('Erro ao ler o arquivo.');
    const conteudo = JSON.parse(data);
    let removido = false;

    conteudo.categorias.forEach(cat => {
      const antes = cat.produtos.length;
      cat.produtos = cat.produtos.filter(p => p.id !== id);
      if (cat.produtos.length < antes) removido = true;
    });

    if (!removido) return res.status(404).json({ erro: 'Produto não encontrado.' });

    fs.writeFile(caminhoArquivo, JSON.stringify(conteudo, null, 2), err => {
      if (err) return res.status(500).send('Erro ao salvar.');
      res.status(200).json({ mensagem: 'Produto deletado com sucesso!' });
    });
  });
});

module.exports = router;
