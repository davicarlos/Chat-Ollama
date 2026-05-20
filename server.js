const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const OLLAMA_URL = process.env.OLLAMA_URL || 'http://localhost:11434';

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.static('public'));

// Rota para servir o arquivo HTML
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Rota para listar modelos disponíveis
app.get('/api/models', async (req, res) => {
  try {
    const response = await axios.get(`${OLLAMA_URL}/api/tags`);
    res.json(response.data);
  } catch (error) {
    console.error('Erro ao buscar modelos:', error.message);
    res.status(500).json({ error: 'Erro ao conectar com Ollama' });
  }
});

// Rota para enviar mensagem e receber resposta
app.post('/api/chat', async (req, res) => {
  try {
    const { message, model = 'mistral' } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Mensagem é obrigatória' });
    }

    // Configurar header para streaming
    res.setHeader('Content-Type', 'application/json');

    const response = await axios.post(
      `${OLLAMA_URL}/api/generate`,
      {
        model,
        prompt: message,
        stream: false,
      },
      { responseType: 'json' }
    );

    res.json({
      response: response.data.response,
      model,
      done: response.data.done
    });
  } catch (error) {
    console.error('Erro ao processar mensagem:', error.message);
    res.status(500).json({ error: 'Erro ao processar sua mensagem' });
  }
});

// Health check
app.get('/api/health', async (req, res) => {
  try {
    await axios.get(`${OLLAMA_URL}/api/tags`, { timeout: 2000 });
    res.json({ status: 'ok', ollama: 'connected' });
  } catch (error) {
    res.status(503).json({ status: 'error', ollama: 'disconnected' });
  }
});

app.listen(PORT, () => {
  console.log(`Chat Ollama rodando em http://localhost:${PORT}`);
  console.log(`Conectando ao Ollama em ${OLLAMA_URL}`);
});
