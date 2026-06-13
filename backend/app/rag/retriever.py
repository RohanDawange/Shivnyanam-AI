"""ChromaDB vector retriever for ShivNyanam AI RAG pipeline."""
from app.config import settings

_client = None
_collection = None


def get_collection():
    global _client, _collection
    if _collection is None:
        import chromadb
        from chromadb.utils import embedding_functions

        _client = chromadb.PersistentClient(path=settings.chroma_dir)
        embed = embedding_functions.SentenceTransformerEmbeddingFunction(
            model_name="sentence-transformers/all-MiniLM-L6-v2"
        )
        _collection = _client.get_or_create_collection(
            "shivnyanam", embedding_function=embed
        )
    return _collection


def retrieve(query: str, k: int = 4) -> list[dict]:
    """Retrieve top-k relevant historical chunks for the given query."""
    try:
        coll = get_collection()
        # Check if collection has data
        count = coll.count()
        if count == 0:
            return []
        res = coll.query(query_texts=[query], n_results=min(k, count))
        docs = res.get("documents", [[]])[0]
        metas = res.get("metadatas", [[]])[0]
        return [
            {"text": d, "source": m.get("source", "unknown"), **m}
            for d, m in zip(docs, metas)
        ]
    except Exception as e:
        print(f"[retriever] ChromaDB error: {e}")
        return []
