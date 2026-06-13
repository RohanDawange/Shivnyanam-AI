"""Build the Chroma vector index from data/*.json.
Run once before starting the server:
    cd backend && python -m app.rag.ingest
"""
import json, os, pathlib
import chromadb
from chromadb.utils import embedding_functions
from app.config import settings

DATA_DIR = pathlib.Path(__file__).resolve().parent.parent / "data"


def load_documents() -> list[dict]:
    docs = []

    # Load personalities
    personalities_file = DATA_DIR / "personalities.json"
    if personalities_file.exists():
        for entry in json.loads(personalities_file.read_text(encoding="utf-8")):
            text = (
                f"{entry['name']}\n\n"
                f"Overview: {entry.get('overview', '')}\n\n"
                f"Details: {entry.get('details', '')}"
            )
            docs.append({
                "id": f"personalities:{entry['slug']}",
                "text": text,
                "metadata": {
                    "category": "personalities",
                    "slug": entry["slug"],
                    "name": entry["name"],
                    "source": f"personalities/{entry['slug']}",
                },
            })

    # Load forts
    forts_file = DATA_DIR / "forts.json"
    if forts_file.exists():
        for entry in json.loads(forts_file.read_text(encoding="utf-8")):
            text = (
                f"{entry['name']}\n\n"
                f"Overview: {entry.get('overview', '')}\n\n"
                f"Details: {entry.get('details', '')}"
            )
            docs.append({
                "id": f"forts:{entry['slug']}",
                "text": text,
                "metadata": {
                    "category": "forts",
                    "slug": entry["slug"],
                    "name": entry["name"],
                    "source": f"forts/{entry['slug']}",
                },
            })

    # Load battles
    battles_file = DATA_DIR / "battles.json"
    if battles_file.exists():
        for entry in json.loads(battles_file.read_text(encoding="utf-8")):
            text = (
                f"{entry['name']}\n\n"
                f"Overview: {entry.get('overview', '')}\n\n"
                f"Details: {entry.get('details', '')}"
            )
            docs.append({
                "id": f"battles:{entry['slug']}",
                "text": text,
                "metadata": {
                    "category": "battles",
                    "slug": entry["slug"],
                    "name": entry["name"],
                    "source": f"battles/{entry['slug']}",
                },
            })

    # Load administration (if exists)
    admin_file = DATA_DIR / "administration.json"
    if admin_file.exists():
        for entry in json.loads(admin_file.read_text(encoding="utf-8")):
            text = (
                f"{entry['name']}\n\n"
                f"Overview: {entry.get('overview', '')}\n\n"
                f"Details: {entry.get('details', '')}"
            )
            docs.append({
                "id": f"administration:{entry['slug']}",
                "text": text,
                "metadata": {
                    "category": "administration",
                    "slug": entry["slug"],
                    "name": entry["name"],
                    "source": f"administration/{entry['slug']}",
                },
            })

    return docs


def main():
    os.makedirs(settings.chroma_dir, exist_ok=True)
    client = chromadb.PersistentClient(path=settings.chroma_dir)
    embed = embedding_functions.SentenceTransformerEmbeddingFunction(
        model_name="sentence-transformers/all-MiniLM-L6-v2"
    )
    coll = client.get_or_create_collection("shivnyanam", embedding_function=embed)

    docs = load_documents()
    if not docs:
        print("No documents found in", DATA_DIR)
        return

    coll.upsert(
        ids=[d["id"] for d in docs],
        documents=[d["text"] for d in docs],
        metadatas=[d["metadata"] for d in docs],
    )
    print(f"✅ Indexed {len(docs)} documents into {settings.chroma_dir}")
    for cat in ["personalities", "forts", "battles", "administration"]:
        count = sum(1 for d in docs if d["metadata"]["category"] == cat)
        if count:
            print(f"   {cat}: {count} entries")


if __name__ == "__main__":
    main()
