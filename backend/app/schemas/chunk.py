from pydantic import BaseModel


class DocumentChunk(BaseModel):
    filename: str
    page_number: int
    chunk_index: int
    text: str


class DocumentChunkResponse(BaseModel):
    filename: str
    chunk_size: int
    chunk_overlap: int
    total_chunks: int
    chunks: list[DocumentChunk]
    message: str | None = None
