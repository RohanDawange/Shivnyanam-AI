from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import json
from app.config import settings

router = APIRouter()

# High-quality offline fallback questions
FALLBACK_QUIZ = [
    {
        "id": "q1", "type": "mcq",
        "question": "Which fort served as capital of Maratha Swarajya for 26+ years before Raigad?",
        "options": ["Shivneri Fort", "Rajgad Fort", "Torna Fort", "Pratapgad Fort"],
        "correctAnswer": "Rajgad Fort",
        "answer_index": 1,
        "explanation": "Rajgad Fort served as Shivaji Maharaj's capital for over 26 years before the coronation shifted the capital to Raigad in 1674."
    },
    {
        "id": "q2", "type": "boolean",
        "question": "Chhatrapati Shivaji Maharaj is known as the 'Father of the Indian Navy'.",
        "options": ["True", "False"],
        "correctAnswer": "True",
        "answer_index": 0,
        "explanation": "Shivaji Maharaj established India's first organized navy and built sea forts like Sindhudurg and Vijaydurg to defend the Konkan coast."
    },
    {
        "id": "q3", "type": "mcq",
        "question": "Who designed and engineered the grand layout of Raigad Fort?",
        "options": ["Moropant Pingale", "Tanaji Malusare", "Hiroji Indulkar", "Baji Prabhu Deshpande"],
        "correctAnswer": "Hiroji Indulkar",
        "answer_index": 2,
        "explanation": "Hiroji Indulkar was the master architect who designed Raigad Fort's royal court, market area, and overall layout."
    },
    {
        "id": "q4", "type": "fill",
        "question": "The eight-minister cabinet created by Chhatrapati Shivaji Maharaj was called the ________ Mandal.",
        "options": [],
        "correctAnswer": "Ashta Pradhan",
        "answer_index": -1,
        "explanation": "The Ashta Pradhan Mandal was a revolutionary merit-based cabinet with the Peshwa as Prime Minister."
    },
    {
        "id": "q5", "type": "mcq",
        "question": "At the Battle of Pratapgad (1659), Shivaji Maharaj used which weapon to defeat Afzal Khan?",
        "options": ["Sword and shield", "Wagh Nakh (tiger claws) and Bichwa dagger", "Spear and lance", "Bow and arrow"],
        "correctAnswer": "Wagh Nakh (tiger claws) and Bichwa dagger",
        "answer_index": 1,
        "explanation": "Shivaji wore concealed armour and carried a Wagh Nakh (iron tiger claws) and Bichwa dagger when Afzal Khan attempted to stab him in a false peace meeting."
    },
]


class QuizRequest(BaseModel):
    topic: str = "Maratha History"
    category: str = "Forts"
    count: int = 5
    difficulty: str = "medium"
    language: str = "en"


@router.post("/generate")
def generate_quiz(req: QuizRequest):
    if not settings.gemini_api_key:
        return {"questions": FALLBACK_QUIZ, "offline": True}

    try:
        import google.generativeai as genai
    except ImportError:
        return {"questions": FALLBACK_QUIZ, "offline": True, "error": "google-generativeai is not installed"}

    genai.configure(api_key=settings.gemini_api_key)
    model = genai.GenerativeModel("gemini-2.0-flash")

    lang_note = {"mr": "in Marathi", "hi": "in Hindi", "en": "in English"}.get(req.language, "in English")

    prompt = f"""Generate exactly {req.count} {req.difficulty}-difficulty quiz questions on Maratha History, category: "{req.category}".
Write {lang_note}.
Include a mix of MCQ, True/False (boolean), and Fill-in-the-blank types.

Return ONLY valid JSON with this exact structure:
{{
  "questions": [
    {{
      "id": "q1",
      "type": "mcq",
      "question": "...",
      "options": ["A", "B", "C", "D"],
      "correctAnswer": "B",
      "answer_index": 1,
      "explanation": "Historical explanation..."
    }},
    {{
      "id": "q2",
      "type": "boolean",
      "question": "...",
      "options": ["True", "False"],
      "correctAnswer": "True",
      "answer_index": 0,
      "explanation": "..."
    }},
    {{
      "id": "q3",
      "type": "fill",
      "question": "Incomplete sentence with ________ blank.",
      "options": [],
      "correctAnswer": "exact answer",
      "answer_index": -1,
      "explanation": "..."
    }}
  ]
}}

No markdown, no extra text. Only the JSON object."""

    try:
        res = model.generate_content(prompt)
        text = res.text.strip().strip("```json").strip("```").strip()
        data = json.loads(text)
        return data
    except json.JSONDecodeError:
        return {"questions": FALLBACK_QUIZ, "offline": True, "error": "AI response parse failed, using fallback"}
    except Exception as e:
        return {"questions": FALLBACK_QUIZ, "offline": True, "error": str(e)}


@router.get("/leaderboard")
def get_leaderboard():
    return {
        "leaderboard": [
            {"name": "Swarajya_Bhakt", "score": 95, "category": "Forts", "difficulty": "Hard"},
            {"name": "Mawala_Veer", "score": 90, "category": "Battles", "difficulty": "Medium"},
            {"name": "Pratap_Garrison", "score": 85, "category": "Personalities", "difficulty": "Medium"},
            {"name": "Hiroji_Indulkar", "score": 80, "category": "Administration", "difficulty": "Hard"},
        ]
    }
