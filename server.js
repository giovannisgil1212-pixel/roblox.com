const express = require('express');
const path = require('path');
const fs = require('fs'); // para salvar em arquivo
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware para ler dados do formulário
app.use(bodyParser.urlencoded({ extended: true }));

// Servir arquivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Rota principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Rota para receber login
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  // salva em arquivo users.json
  const userData = { username, password };
  fs.appendFileSync('users.json', JSON.stringify(userData) + '\n');

  res.send('Usuário e senha armazenados!');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
