# ShivNyanam AI Deployment

## Frontend: Vercel

1. Push this repository to GitHub.
2. Create a new Vercel project.
3. Set the root directory to `frontend`.
4. Set environment variables:
   - `NEXT_PUBLIC_API_URL=https://your-render-backend.onrender.com`
5. Build settings:
   - Install command: `npm install`
   - Build command: `npm run build`
   - Output: Next.js default

## Backend: Render

1. Create a new Render web service from the same GitHub repository.
2. Set the root directory to `backend`.
3. Use Docker deployment. Render can read `backend/render.yaml`, or you can configure manually.
4. Set environment variables:
   - `GEMINI_API_KEY=your_google_ai_studio_key`
   - `CORS_ORIGINS=https://your-frontend-domain.vercel.app`
   - `CHROMA_DIR=./chroma_store`
   - `DATABASE_URL=sqlite:///./shivnyanam.db`
5. Health check path: `/health`.

## Local Verification Before Deploy

From `frontend`:

```bash
npm run lint
npm run build
```

From `backend`:

```bash
.venv\Scripts\python.exe -c "from app.main import app; print(app.title)"
```

The app also runs without `GEMINI_API_KEY` in offline mode using the bundled encyclopedia data. Set the key to enable Gemini-powered chat, stories, and generated quizzes.
