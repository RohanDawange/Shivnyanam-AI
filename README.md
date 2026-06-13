# ShivNyanam AI

A complete AI-powered digital encyclopedia and chatbot for Maratha history — Chhatrapati Shivaji Maharaj, Sambhaji Maharaj, forts, battles, warriors, and administration.

> **Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS · FastAPI (Python) · Gemini AI · RAG (ChromaDB + sentence-transformers) · LangChain

---

## Folder Structure

```
shivnyanam-ai/
├── frontend/                   Next.js 15 app (deploy to Vercel)
│   ├── app/
│   │   ├── layout.tsx          Root layout + navbar + footer
│   │   ├── page.tsx            Landing page (hero, features, categories)
│   │   ├── chat/page.tsx       AI Chatbot (streaming, language selector)
│   │   ├── knowledge/
│   │   │   ├── page.tsx        Encyclopedia browser (all categories)
│   │   │   └── [category]/[slug]/page.tsx  Entry detail page
│   │   ├── timeline/page.tsx   Interactive historical timeline
│   │   ├── story/page.tsx      AI Story Mode (4 narrative styles)
│   │   ├── quiz/page.tsx       AI Quiz Generator (MCQ, T/F, fill)
│   │   └── api/chat/route.ts   Next.js proxy → FastAPI
│   ├── tailwind.config.ts
│   ├── package.json
│   └── .env.example
│
├── backend/                    FastAPI app (deploy to Render)
│   ├── app/
│   │   ├── main.py             FastAPI entry point
│   │   ├── config.py           Settings (env vars)
│   │   ├── routers/
│   │   │   ├── chat.py         POST /api/chat  (streaming RAG + Gemini)
│   │   │   ├── knowledge.py    GET  /api/knowledge/{category}/{slug}
│   │   │   ├── quiz.py         POST /api/quiz/generate
│   │   │   ├── story.py        POST /api/story  (streaming)
│   │   │   └── admin.py        GET/POST /api/admin/*
│   │   ├── rag/
│   │   │   ├── ingest.py       Loads data/*.json into ChromaDB
│   │   │   ├── retriever.py    Semantic search via ChromaDB
│   │   │   └── prompts.py      System prompts + user prompt builders
│   │   └── data/
│   │       ├── personalities.json   14 historical figures
│   │       ├── forts.json           10 Maratha forts
│   │       └── battles.json         6 key battles
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env.example
│
└── README.md
```

---

## Environment Variables

### `frontend/.env.local`
```
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxx
CLERK_SECRET_KEY=sk_test_xxx
```

### `backend/.env`
```
GEMINI_API_KEY=your_google_ai_studio_key
DATABASE_URL=sqlite:///./shivnyanam.db
CHROMA_DIR=./chroma_store
CORS_ORIGINS=http://localhost:3000
```

Get a free Gemini API key: https://aistudio.google.com/app/apikey

---

## Run Locally

### Step 1 — Backend

```bash
cd backend

# Create virtual environment
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set up environment
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY

# Build the ChromaDB vector index (run once)
python -m app.rag.ingest

# Start the API server
uvicorn app.main:app --reload --port 8000
```

Backend will be running at: http://localhost:8000

Test it: http://localhost:8000/docs (Swagger UI)

---

### Step 2 — Frontend

```bash
cd frontend

# Install dependencies
npm install

# Set up environment
cp .env.example .env.local
# Edit .env.local if needed

# Start dev server
npm run dev
```

Frontend will be running at: http://localhost:3000

---

## Features

| Feature | Route | Description |
|---------|-------|-------------|
| AI Chat | `/chat` | Streaming chatbot with Gemini + RAG, language selector |
| Knowledge Base | `/knowledge` | Searchable encyclopedia — 14 personalities, 10 forts, 6 battles |
| Timeline | `/timeline` | Interactive chronological timeline 1630–1689 |
| Story Mode | `/story` | AI-generated stories in 4 modes (Story, Student, Detailed, Research) |
| Quiz | `/quiz` | AI-generated MCQ/T-F/Fill quiz with scoring |

---

## RAG Architecture

```
User Question
    → FastAPI /api/chat
    → ChromaDB semantic search (sentence-transformers/all-MiniLM-L6-v2)
    → Retrieve top-4 relevant historical chunks
    → Build prompt with context + language instruction
    → Gemini 2.0 Flash (stream)
    → Streaming answer with citations [#1], [#2]
    → Next.js renders with ReactMarkdown
```

---

## Adding More Data

Edit `backend/app/data/personalities.json` / `forts.json` / `battles.json` and add entries in this format:

```json
{
  "name": "Entry Name",
  "slug": "entry-slug",
  "overview": "Short overview sentence.",
  "details": "Full detailed description..."
}
```

Then re-run the ingest:
```bash
python -m app.rag.ingest
```

For forts/personalities, extra fields like `birth`, `death`, `location`, `opponents` are also displayed on the detail page.

---

## Deployment

### Frontend → Vercel

1. Push `frontend/` to GitHub
2. Import to Vercel (set root dir to `frontend/`)
3. Set environment variables:
   - `NEXT_PUBLIC_API_URL` = your Render backend URL
4. Deploy

### Backend → Render

1. New → Web Service → connect GitHub repo (root = `backend/`)
2. Runtime: Docker (uses `Dockerfile`) OR Python
   - Build: `pip install -r requirements.txt && python -m app.rag.ingest`
   - Start: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
3. Add environment variables from `.env.example`
4. Optional: add PostgreSQL add-on for `DATABASE_URL`

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| POST | `/api/chat` | Streaming AI chat (RAG + Gemini) |
| POST | `/api/chat/sources` | Get RAG sources for a query |
| GET | `/api/knowledge` | List all categories |
| GET | `/api/knowledge/{category}` | List entries in category |
| GET | `/api/knowledge/{category}/{slug}` | Get single entry |
| POST | `/api/quiz/generate` | Generate AI quiz questions |
| GET | `/api/quiz/leaderboard` | Get leaderboard |
| POST | `/api/story` | Generate AI story (streaming) |
| GET | `/api/story/modes` | Get available story modes |
| GET | `/api/admin/analytics` | Admin analytics |
| POST | `/api/admin/content/add` | Add custom content |

---

## Roadmap

- [ ] Clerk authentication (keys provisioned, middleware stub ready)
- [ ] Voice assistant (Web Speech API integration)
- [ ] PDF ingestion in RAG pipeline (LangChain PyPDFLoader)
- [ ] Admin panel UI for content management
- [ ] Student dashboard with progress tracking
- [ ] PostgreSQL for persistent quiz scores/leaderboard

---

**Jai Bhavani, Jai Shivaji** 🚩
