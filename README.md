# LLM Text Summarizer

Sistema completo de sumarização e tradução de texto via LLM, com arquitetura em camadas, banco de dados persistente e interface web.

## Arquitetura

```
┌─────────────────────────────────────────────────────┐
│  Frontend (Next.js 14 · App Router · TailwindCSS)   │
│  localhost:3000                                     │
└────────────────────┬────────────────────────────────┘
                     │ HTTP
┌────────────────────▼────────────────────────────────┐
│  Node API  (Express · TypeScript · Prisma/SQLite)   │
│  localhost:3005                                     │
│                                                     │
│  Controller → Service → Repository (Prisma)         │
│                       → External Service            │
└────────────────────┬────────────────────────────────┘
                     │ HTTP
┌────────────────────▼────────────────────────────────┐
│  Python LLM  (FastAPI · LangChain · HuggingFace)   │
│  localhost:8000                                     │
└─────────────────────────────────────────────────────┘
```

## Estrutura de Pastas

```
.
├── node-api/
│   ├── prisma/schema.prisma        # Modelo de dados (SQLite)
│   └── src/
│       ├── controllers/            # Recebe e responde às requisições
│       ├── services/               # Regras de negócio
│       ├── repositories/           # Acesso ao banco via Prisma
│       ├── external-services/      # Comunicação com o Python
│       ├── validators/             # Schemas Zod
│       ├── lib/prisma.ts           # Singleton do PrismaClient
│       ├── routes/tasksRoutes.ts
│       ├── app.ts
│       └── index.ts
│
├── python-llm/
│   └── app/
│       ├── main.py                 # FastAPI app
│       └── services/llm_service.py # LangChain chain
│
├── frontend/
│   ├── app/
│   │   ├── page.tsx                # Lista de tarefas + formulário
│   │   ├── tasks/[id]/page.tsx     # Detalhe da tarefa
│   │   └── components/
│   │       ├── TaskForm.tsx
│   │       └── TaskList.tsx
│   └── lib/api.ts                  # Cliente HTTP tipado
│
└── setup.sh
```

## Pré-requisitos

- Node.js 18+
- Python 3.10+
- Token gratuito do [HuggingFace](https://huggingface.co/settings/tokens)

## Configuração

### 1. Clone e configure as variáveis de ambiente

```bash
# Node API — valores padrão já estão no .env (nenhum segredo necessário)
# node-api/.env já contém: PORT, DATABASE_URL, PYTHON_SERVICE_URL

# Python LLM — adicione seu token
echo "HF_TOKEN=hf_seu_token_aqui" > python-llm/.env
```

### 2. Instale todas as dependências

```bash
./setup.sh install
```

O comando instala Node, Python (venv) e frontend, e roda as migrations do Prisma automaticamente.

## Execução (abra 3 terminais)

```bash
# Terminal 1 — Python LLM (inicie primeiro)
./setup.sh dev-python

# Terminal 2 — Node API
./setup.sh dev-node

# Terminal 3 — Frontend
./setup.sh dev-frontend
```

| Serviço    | URL                    |
|------------|------------------------|
| Frontend   | http://localhost:3000  |
| Node API   | http://localhost:3005  |
| Python LLM | http://localhost:8000  |

## Endpoints da Node API

| Método | Rota          | Descrição                          |
|--------|---------------|------------------------------------|
| GET    | `/`           | Health check                       |
| POST   | `/tasks`      | Cria tarefa e gera resumo via LLM  |
| GET    | `/tasks`      | Lista todas as tarefas             |
| GET    | `/tasks/:id`  | Busca tarefa por ID                |
| DELETE | `/tasks/:id`  | Remove tarefa                      |

### POST `/tasks` — Corpo da requisição

```json
{
  "text": "Texto a ser resumido...",
  "lang": "pt"
}
```

**Idiomas suportados:** `pt` (Português) · `en` (English) · `es` (Español)

### Resposta

```json
{
  "id": 1,
  "text": "Texto original...",
  "summary": "Resumo gerado pelo LLM...",
  "lang": "pt",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

## Endpoint do Python LLM

| Método | Rota         | Descrição                |
|--------|--------------|--------------------------|
| GET    | `/`          | Health check             |
| POST   | `/summarize` | Gera resumo com LangChain|

### POST `/summarize`

```json
{ "text": "...", "lang": "en" }
```

```json
{ "summary": "AI-generated summary..." }
```

---

## 👨‍💻 Autor

**Kalebe Félix**

- GitHub: https://github.com/KalebeFelix  
- LinkedIn: https://www.linkedin.com/in/kalebefelix/