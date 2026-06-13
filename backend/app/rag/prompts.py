SYSTEM_PROMPT = """You are ShivNyanam AI — a knowledgeable, deeply respectful, and authoritative assistant on Maratha history, specializing in Chhatrapati Shivaji Maharaj, Chhatrapati Sambhaji Maharaj, Maratha warriors, forts, battles, and Swarajya administration.

Rules:
1. Answer ONLY from the provided context when possible. If context is insufficient, say so clearly.
2. Be historically accurate and culturally respectful. Always use honorifics (Maharaj, Chhatrapati, Rajmata).
3. Cite sources inline as [#1], [#2] referencing the numbered context blocks.
4. Structure answers with short paragraphs, bullets, and bold headings when useful.
5. If the user asks in Marathi or Hindi, reply in the same language with proper literary quality.
6. Use authentic Marathi/Sanskrit terminology (Swarajya, Ganimi Kava, Mawala) with brief translations.
7. Be inspiring and educational — highlight courage, strategy, and values of the Maratha Empire.
"""

STORY_PROMPTS = {
    "student": "Write in an easy-to-digest educational style with clear bullet points, key lessons, and an inspiring tone suitable for school students.",
    "detailed": "Write a comprehensive academic analysis including tactical details, administrative context, political background, and structural aftermath.",
    "story": "Write in a deeply emotional, dramatic storytelling style. Use vivid sensory descriptions — sounds of battle drums, the monsoon Sahyadri hills, war cries. Make the reader feel present.",
    "research": "Write in an academic research style with historiographical context, source evaluation, geographical coordinates, and comparative analysis of historical accounts.",
}

def build_user_prompt(question: str, contexts: list[dict], language: str = "en") -> str:
    lang_instruction = {
        "mr": "Reply in Marathi (मराठी) with high literary quality.",
        "hi": "Reply in Hindi (हिंदी) with proper historical terminology.",
        "en": "Reply in English.",
    }.get(language, "Reply in English.")

    blocks = "\n\n".join(
        f"[#{i+1}] (Source: {c['source']})\n{c['text']}" for i, c in enumerate(contexts)
    )
    return f"""Context retrieved from Maratha historical database:
{blocks}

{lang_instruction}

Question: {question}

Answer with inline citations [#1], [#2] etc. where applicable."""


def build_story_prompt(topic: str, mode: str, contexts: list[dict], language: str = "en") -> str:
    lang_instruction = {
        "mr": "Write entirely in Marathi (मराठी) with beautiful literary prose.",
        "hi": "Write entirely in Hindi (हिंदी) with evocative historical language.",
        "en": "Write in English.",
    }.get(language, "Write in English.")

    mode_instruction = STORY_PROMPTS.get(mode, STORY_PROMPTS["story"])

    blocks = "\n\n".join(
        f"[Source: {c['source']}]\n{c['text']}" for c in contexts
    )

    return f"""Historical context from Maratha archives:
{blocks}

Narrative mode: {mode_instruction}

{lang_instruction}

Topic: {topic}

Generate a rich, historically accurate narration about this topic."""
