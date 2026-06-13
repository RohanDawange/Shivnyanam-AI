from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from app.config import settings
from app.rag.retriever import retrieve
from app.rag.prompts import SYSTEM_PROMPT, build_story_prompt
from app.services.local_history import build_offline_story

router = APIRouter()

STORY_MODES = [
    {"id": "student",  "label": "Student Mode",  "desc": "Easy to digest, bullet points, inspiring."},
    {"id": "detailed", "label": "Detailed Mode",  "desc": "Deep academic analysis, tactics, administration."},
    {"id": "story",    "label": "Story Mode",     "desc": "Emotional, dramatic, vivid historical narration."},
    {"id": "research", "label": "Research Mode",  "desc": "Academic with sources, historiography, debate."},
]

DEFAULT_STORIES = [
    {"title": "Recapture of Sinhagad (Tanaji Malusare)", "prompt": "Tell me the story of Tanaji Malusare recapturing Kondhana fort at night."},
    {"title": "Battle of Pavan Khind", "prompt": "Tell me the emotional story of Baji Prabhu Deshpande defending Ghodkhind with 300 soldiers."},
    {"title": "Escape from Agra Fort", "prompt": "How did Shivaji Maharaj outwit Aurangzeb and escape Agra?"},
    {"title": "The Humiliation of Shaista Khan", "prompt": "Tell me about the daring midnight raid of Lal Mahal by Shivaji Maharaj."},
]


class StoryRequest(BaseModel):
    prompt: str
    mode: str = "story"
    language: str = "en"


@router.get("/modes")
def get_modes():
    return {"modes": STORY_MODES, "defaults": DEFAULT_STORIES}


@router.post("")
def generate_story(req: StoryRequest):
    if not settings.gemini_api_key:
        story = build_offline_story(req.prompt, req.mode, req.language)
        return StreamingResponse(iter([story]), media_type="text/plain")

    try:
        import google.generativeai as genai
    except ImportError as exc:
        raise HTTPException(503, "google-generativeai is not installed in this environment") from exc

    genai.configure(api_key=settings.gemini_api_key)

    contexts = retrieve(req.prompt, k=3)
    user_prompt = build_story_prompt(req.prompt, req.mode, contexts, req.language)

    model = genai.GenerativeModel(
        "gemini-2.0-flash",
        system_instruction=SYSTEM_PROMPT,
    )

    def stream():
        try:
            for chunk in model.generate_content(user_prompt, stream=True):
                if chunk.text:
                    yield chunk.text
        except Exception as e:
            yield f"\n\n[error] {e}"

    return StreamingResponse(stream(), media_type="text/plain")
