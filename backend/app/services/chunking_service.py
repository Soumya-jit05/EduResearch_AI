import re

from app.schemas.chunk import DocumentChunk, DocumentChunkResponse
from app.schemas.document import DocumentPage
from app.services.pdf_service import OCR_NOT_SUPPORTED_MESSAGE

SENTENCE_BOUNDARY_PATTERN = re.compile(r"[.!?](?:[\"')\]]*)\s+")
WORD_BOUNDARY_PATTERN = re.compile(r"\s+")


def validate_chunk_config(chunk_size: int, chunk_overlap: int) -> None:
    if chunk_size <= 0:
        raise ValueError("chunk_size must be greater than 0.")
    if chunk_overlap < 0:
        raise ValueError("chunk_overlap must be greater than or equal to 0.")
    if chunk_overlap >= chunk_size:
        raise ValueError("chunk_overlap must be smaller than chunk_size.")


def clean_text(text: str) -> str:
    return re.sub(r"\s+", " ", text).strip()


def _find_chunk_end(
    text: str,
    start: int,
    chunk_size: int,
    chunk_overlap: int,
) -> int:
    window_end = min(start + chunk_size, len(text))
    if window_end == len(text):
        return len(text)

    window = text[start:window_end]

    sentence_matches = [
        match
        for match in SENTENCE_BOUNDARY_PATTERN.finditer(window)
        if match.end() > chunk_overlap
    ]
    if sentence_matches:
        return start + sentence_matches[-1].end()

    word_matches = [
        match
        for match in WORD_BOUNDARY_PATTERN.finditer(window)
        if match.end() > chunk_overlap
    ]
    if word_matches:
        return start + word_matches[-1].end()

    return window_end


def _find_overlap_start(
    text: str,
    previous_start: int,
    end: int,
    chunk_overlap: int,
) -> int:
    target = max(0, end - chunk_overlap)
    if target <= previous_start:
        return previous_start

    if target == 0 or text[target - 1] == " ":
        return target

    if text[target] == " ":
        return target + 1

    boundary = text.rfind(" ", previous_start, target)
    if boundary >= previous_start and boundary + 1 > previous_start:
        return boundary + 1

    next_boundary = text.find(" ", target)
    if next_boundary != -1:
        return next_boundary + 1

    return target


def chunk_document(
    pages: list[DocumentPage],
    filename: str,
    chunk_size: int = 1000,
    chunk_overlap: int = 200,
) -> DocumentChunkResponse:
    validate_chunk_config(chunk_size, chunk_overlap)

    chunks: list[DocumentChunk] = []
    chunk_index = 0

    for page in pages:
        cleaned_text = clean_text(page.text)
        if not cleaned_text:
            continue

        start = 0
        while start < len(cleaned_text):
            end = _find_chunk_end(
                cleaned_text,
                start,
                chunk_size,
                chunk_overlap,
            )
            chunk_text = cleaned_text[start:end].strip()

            if chunk_text:
                chunks.append(
                    DocumentChunk(
                        filename=filename,
                        page_number=page.page_number,
                        chunk_index=chunk_index,
                        text=chunk_text,
                    )
                )
                chunk_index += 1

            if end == len(cleaned_text):
                break

            start = _find_overlap_start(
                text=cleaned_text,
                previous_start=start,
                end=end,
                chunk_overlap=chunk_overlap,
            )

    return DocumentChunkResponse(
        filename=filename,
        chunk_size=chunk_size,
        chunk_overlap=chunk_overlap,
        total_chunks=len(chunks),
        chunks=chunks,
        message=OCR_NOT_SUPPORTED_MESSAGE if not chunks else None,
    )
