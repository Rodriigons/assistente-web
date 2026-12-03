# Assistente Web — Interface RAG Corporativa

Interface de chat desenvolvida em **React** e **Tailwind CSS** para interação com o **Assistente RAG Corporativo**. O sistema permite enviar perguntas em linguagem natural e consultar respostas fundamentadas exclusivamente na base de conhecimento da empresa, consumindo a API [`assistente-api`](https://github.com/Rodriigons/assistente-api).

## Funcionalidades

- **Chat interativo em tempo real:** Histórico de mensagens diferenciado entre usuário e assistente.
- **Feedback visual de carregamento:** Indicador animado enquanto a API consulta a base vetorial e gera a resposta.
- **Rolagem automática:** Acompanhamento fluido das novas mensagens enviadas e recebidas.
- **Tratamento de falhas de conexão:** Alerta amigável caso o servidor da API esteja indisponível.

## Tecnologias Utilizadas

- **React** (Hooks: `useState`, `useEffect`, `useRef`)
- **Vite**
- **Tailwind CSS**
- **Fetch API** (integração REST)

## Como Executar o Projeto

### Pré-requisitos
- **Node.js** (v18 ou superior)
- O back-end **[assistente-api](https://github.com/Rodriigons/assistente-api)** em execução localmente na porta `8000` (`http://127.0.0.1:8000`).

### Passo a passo

1. Clone o repositório:
   ```bash
   git clone [https://github.com/Rodriigons/assistente-web.git](https://github.com/Rodriigons/assistente-web.git)
   cd assistente-web