import json, pathlib
from fastapi import APIRouter, HTTPException

router = APIRouter()
DATA_DIR = pathlib.Path(__file__).resolve().parent.parent / "data"

VALID_CATEGORIES = {"personalities", "forts", "battles", "administration"}


def _load(category: str):
    if category not in VALID_CATEGORIES:
        raise HTTPException(404, f"Unknown category '{category}'. Valid: {sorted(VALID_CATEGORIES)}")
    f = DATA_DIR / f"{category}.json"
    if not f.exists():
        raise HTTPException(404, f"Data file for '{category}' not found")
    return json.loads(f.read_text(encoding="utf-8"))


@router.get("")
def list_all():
    result = {}
    for cat in VALID_CATEGORIES:
        f = DATA_DIR / f"{cat}.json"
        if f.exists():
            result[cat] = json.loads(f.read_text(encoding="utf-8"))
    return result


@router.get("/categories")
def list_categories():
    return {"categories": [cat for cat in VALID_CATEGORIES if (DATA_DIR / f"{cat}.json").exists()]}


@router.get("/{category}")
def list_category(category: str):
    return _load(category)


@router.get("/{category}/{slug}")
def get_entry(category: str, slug: str):
    for entry in _load(category):
        if entry.get("slug") == slug:
            return entry
    raise HTTPException(404, f"Entry '{slug}' not found in '{category}'")
