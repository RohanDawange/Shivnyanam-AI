import json
from pathlib import Path

DATA_DIR = Path(__file__).resolve().parent.parent / "data"
CATEGORIES = ("personalities", "forts", "battles", "administration")


def load_entries() -> list[dict]:
    entries: list[dict] = []
    for category in CATEGORIES:
        path = DATA_DIR / f"{category}.json"
        if not path.exists():
            continue
        for entry in json.loads(path.read_text(encoding="utf-8")):
            entries.append({**entry, "category": category})
    return entries


def search_entries(query: str, limit: int = 4) -> list[dict]:
    terms = [term.lower() for term in query.split() if len(term) > 2]
    scored: list[tuple[int, dict]] = []
    for entry in load_entries():
        haystack = " ".join(
            str(entry.get(key, ""))
            for key in ("name", "title", "overview", "details", "location", "year")
        ).lower()
        score = sum(haystack.count(term) for term in terms)
        if score:
            scored.append((score, entry))

    if not scored:
        return load_entries()[:limit]

    scored.sort(key=lambda item: item[0], reverse=True)
    return [entry for _, entry in scored[:limit]]


def build_offline_answer(question: str, language: str = "en") -> str:
    matches = search_entries(question, limit=3)
    if language == "mr":
        intro = "Gemini API key configured nahi, so he local encyclopedia madhun offline answer aahe."
    elif language == "hi":
        intro = "Gemini API key configured nahi hai, isliye yeh local encyclopedia se offline answer hai."
    else:
        intro = "Gemini API key is not configured, so this is an offline answer from the local encyclopedia."

    lines = [intro, "", "**Relevant entries**"]
    for index, entry in enumerate(matches, start=1):
        title = entry.get("name") or entry.get("title") or "Untitled"
        overview = entry.get("overview") or entry.get("details", "")
        lines.append(f"{index}. **{title}** [{entry.get('category', 'source')}]")
        if overview:
            lines.append(f"   {overview}")

    lines.extend(
        [
            "",
            "Start the full RAG pipeline and set GEMINI_API_KEY for cited, streaming AI answers.",
        ]
    )
    return "\n".join(lines)


def build_offline_story(topic: str, mode: str = "story", language: str = "en") -> str:
    matches = search_entries(topic, limit=2)
    mode_label = {
        "student": "student guide",
        "detailed": "detailed note",
        "research": "research brief",
        "story": "story",
    }.get(mode, "story")
    lines = [
        f"Offline {mode_label}: {topic}",
        "",
        "The full AI storyteller needs GEMINI_API_KEY. Until then, here is a grounded draft from the bundled encyclopedia:",
        "",
    ]
    for entry in matches:
        title = entry.get("name") or entry.get("title") or "Historical entry"
        details = entry.get("details") or entry.get("overview") or ""
        lines.append(f"**{title}**")
        lines.append(details)
        lines.append("")
    return "\n".join(lines).strip()
