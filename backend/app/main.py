from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.routers import chat, knowledge, quiz, story, admin

app = FastAPI(title="ShivNyanam AI", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_list,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat.router,      prefix="/api/chat",      tags=["chat"])
app.include_router(knowledge.router, prefix="/api/knowledge", tags=["knowledge"])
app.include_router(quiz.router,      prefix="/api/quiz",      tags=["quiz"])
app.include_router(story.router,     prefix="/api/story",     tags=["story"])
app.include_router(admin.router,     prefix="/api/admin",     tags=["admin"])

@app.get("/")
def root():
    return {"name": "ShivNyanam AI", "status": "ok", "version": "1.0.0"}

@app.get("/health")
def health():
    return {"status": "healthy"}
