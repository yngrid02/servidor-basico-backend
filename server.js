const express = require('express');
const app = express();

app.use(express.json());


app.get('/usuarios', (req, res) => {
  res.status(200).json({
    metodo: 'GET',
    mensagem: 'Lista de usuários retornada com sucesso.',
    dados: [
      { id: 1, nome: 'Ana' },
      { id: 2, nome: 'Carlos' }
    ]
  });
});

// Rota POST
app.post('/usuarios', (req, res) => {
  const { nome, email } = req.body;

  res.status(201).json({
    metodo: 'POST',
    mensagem: 'Usuário cadastrado com sucesso.',
    usuario: {
      id: 3,
      nome: nome || 'Nome não informado',
      email: email || 'Email não informado'
    }
  });
});


app.put('/usuarios/1', (req, res) => {
  const { nome, email } = req.body;

  res.status(200).json({
    metodo: 'PUT',
    mensagem: 'Usuário atualizado completamente com sucesso.',
    usuario: {
      id: 1,
      nome: nome || 'Nome atualizado',
      email: email || 'email@exemplo.com'
    }
  });
});


app.patch('/usuarios/1', (req, res) => {
  const { nome } = req.body;

  res.status(200).json({
    metodo: 'PATCH',
    mensagem: 'Usuário atualizado parcialmente com sucesso.',
    alteracao: {
      id: 1,
      nome: nome || 'Nome parcialmente atualizado'
    }
  });
});


app.delete('/usuarios/1', (req, res) => {
  res.status(200).json({
    metodo: 'DELETE',
    mensagem: 'Usuário removido com sucesso.',
    usuarioRemovido: {
      id: 1
    }
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});