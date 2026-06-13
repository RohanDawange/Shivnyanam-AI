from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from app.config import settings
from app.rag.retriever import retrieve
from app.rag.prompts import SYSTEM_PROMPT, build_user_prompt
from app.services.local_history import build_offline_answer

router = APIRouter()


class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    messages: list[ChatMessage]
    language: str = "en"  # en | mr | hi


SUGGESTED_QUESTIONS = {
    "shivaji": [
        "How did Shivaji Maharaj escape from Agra?",
        "What was the Ashta Pradhan Mandal?",
        "Tell me about Ganimi Kava strategy.",
    ],
    "sambhaji": [
        "How many battles did Sambhaji Maharaj fight?",
        "Why is Sambhaji Maharaj called a martyr?",
        "Who was Yesubai?",
    ],
    "fort": [
        "Why is Raigad Fort the capital of Swarajya?",
        "Tell me about Sindhudurg sea fort.",
        "What happened at Pratapgad Fort?",
    ],
    "battle": [
        "Explain the Battle of Salher.",
        "What happened at Pavan Khind?",
        "Tell me about the Sack of Surat.",
    ],
    "default": [
        "Who was Chhatrapati Shivaji Maharaj?",
        "Tell me about Raigad Fort.",
        "Explain the Battle of Pratapgad.",
    ],
}


def get_suggestions(question: str) -> list[str]:
    q = question.lower()
    for key, suggestions in SUGGESTED_QUESTIONS.items():
        if key != "default" and key in q:
            return suggestions
    return SUGGESTED_QUESTIONS["default"]


@router.post("")
def chat(req: ChatRequest):
    if not settings.gemini_api_key:
        answer = build_offline_answer(req.messages[-1].content, req.language)
        return StreamingResponse(iter([answer]), media_type="text/plain")

    try:
        import google.generativeai as genai
    except ImportError as exc:
        raise HTTPException(503, "google-generativeai is not installed in this environment") from exc

    genai.configure(api_key=settings.gemini_api_key)

    question = req.messages[-1].content
    contexts = retrieve(question, k=4)
    user_prompt = build_user_prompt(question, contexts, req.language)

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


@router.post("/sources")
def sources(req: ChatRequest):
    question = req.messages[-1].content
    contexts = retrieve(question, k=4)
    return {
        "sources": contexts,
        "suggested_questions": get_suggestions(question),
    }
