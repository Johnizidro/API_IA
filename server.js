require('dotenv').config();
const express = require('express');
const cors = require('cors');
const perguntaRoutes = require('./routes/rotas');

const app = express();
app.use(cors());
app.use(express.json());

// Rotas
app.use('/api/pergunta', perguntaRoutes);

// Inicialização
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});