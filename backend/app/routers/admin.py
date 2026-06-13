from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter()

# In-memory store (replace with DB in production)
_custom_articles: list[dict] = []
_analytics = {
    "total_chats": 0,
    "quizzes_solved": 0,
    "stories_generated": 0,
}


class ArticleRequest(BaseModel):
    title: str
    category: str
    description: str
    source: str = "Admin Upload"


@router.get("/analytics")
def get_analytics():
    return {
        "analytics": _analytics,
        "custom_articles": len(_custom_articles),
    }


@router.post("/content/add")
def add_content(req: ArticleRequest):
    if not req.title or not req.description:
        raise HTTPException(400, "Title and description are required")
    article = {
        "id": f"custom-{len(_custom_articles) + 1}",
        "title": req.title,
        "category": req.category,
        "description": req.description,
        "source": req.source,
    }
    _custom_articles.append(article)
    return {"success": True, "article": article, "total": len(_custom_articles)}


@router.get("/content")
def list_content():
    return {"articles": _custom_articles}
