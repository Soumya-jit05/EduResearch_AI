from typing import TypedDict

from sentence_transformers import SentenceTransformer

from app.schemas.chunk import DocumentChunk

MODEL_NAME = "sentence-transformers/all-MiniLM-L6-v2"


class ChunkEmbedding(TypedDict):
    filename: str
    page_number: int
    chunk_index: int
    embedding: list[float]


_model: SentenceTransformer | None = None


def _get_model() -> SentenceTransformer:
    global _model

    if _model is None:
        _model = SentenceTransformer(MODEL_NAME, device="cpu")

    return _model


def _to_float_list(embedding: object) -> list[float]:
    if hasattr(embedding, "tolist"):
        values = embedding.tolist()
    else:
        values = embedding

    return [float(value) for value in values]


def generate_embedding(text: str) -> list[float]:
    if not text or not text.strip():
        raise ValueError("text must not be empty.")

    embedding = _get_model().encode(
        text,
        convert_to_numpy=True,
        show_progress_bar=False,
    )
    return _to_float_list(embedding)


def generate_embeddings(chunks: list[DocumentChunk]) -> list[ChunkEmbedding]:
    if not chunks:
        return []

    texts = [chunk.text for chunk in chunks]
    if any(not text or not text.strip() for text in texts):
        raise ValueError("chunk text must not be empty.")

    embeddings = _get_model().encode(
        texts,
        convert_to_numpy=True,
        show_progress_bar=False,
    )

    return [
        {
            "filename": chunk.filename,
            "page_number": chunk.page_number,
            "chunk_index": chunk.chunk_index,
            "embedding": _to_float_list(embedding),
        }
        for chunk, embedding in zip(chunks, embeddings, strict=True)
    ]
