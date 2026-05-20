# Chat com Ollama 🤖

Uma aplicação web simples e moderna para conversar com modelos de IA locais usando Ollama.

## Requisitos

- **Node.js** (v14 ou superior)
- **Ollama** instalado e rodando localmente

## Instalação

### 1. Instalar Ollama

Baixe e instale o Ollama em: https://ollama.ai

### 2. Puxar um modelo (exemplo com Mistral)

```bash
ollama pull mistral
```

Outros modelos disponíveis:
- `mistral` - Modelo rápido e eficiente (recomendado para começar)
- `llama2` - Modelo geral de propósito
- `neural-chat` - Otimizado para chat
- `dolphin-mixtral` - Modelo poderoso

### 3. Iniciar o Ollama

```bash
ollama serve
```

O Ollama estará disponível em `http://localhost:11434` por padrão.

### 4. Clonar/baixar este projeto

```bash
cd /home/davi/Projetos/chat\ ollama
```

### 5. Instalar dependências

```bash
npm install
```

## Uso

### Modo desenvolvimento (com auto-reload)

```bash
npm run dev
```

### Modo produção

```bash
npm start
```

A aplicação estará disponível em `http://localhost:3000`

## Configuração

### Variáveis de ambiente

Você pode configurar o URL do Ollama usando variáveis de ambiente:

```bash
OLLAMA_URL=http://localhost:11434 npm start
```

Ou criar um arquivo `.env`:

```
OLLAMA_URL=http://localhost:11434
PORT=3000
```

## Arquitetura

```
chat-ollama/
├── server.js              # Backend Express
├── public/
│   └── index.html        # Frontend (HTML + CSS + JS)
├── package.json          # Dependências
└── README.md            # Este arquivo
```

## Funcionalidades

✅ Interface moderna e responsiva
✅ Seleção de modelos disponíveis
✅ Chat em tempo real com Ollama
✅ Indicador de status de conexão
✅ Design adaptativo para mobile
✅ Auto-resize de textarea
✅ Tecla Enter para enviar (Shift+Enter para quebra de linha)

## Troubleshooting

### Erro: "Erro ao conectar com Ollama"

- Verifique se o Ollama está rodando: `ollama serve`
- Verifique se a URL está correta (padrão: `http://localhost:11434`)
- Tente acessar `http://localhost:11434/api/tags` no navegador

### Nenhum modelo aparece

- Execute: `ollama pull mistral` para baixar um modelo
- Lista de modelos: https://ollama.ai/library

### Mensagens demoram muito

- Modelos maiores (llama2) são mais lentos
- Tente um modelo menor como `mistral` ou `neural-chat`
- A velocidade depende do seu hardware

## Dicas

- Use modelos menores (mistral) para respostas mais rápidas
- Use modelos maiores (llama2) para respostas mais detalhadas
- Modelos especializados (neural-chat) podem ter melhor desempenho em conversas

## Licença

MIT
