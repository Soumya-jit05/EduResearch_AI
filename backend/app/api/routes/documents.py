from fastapi import APIRouter, File, HTTPException, Query, UploadFile, status

from app.schemas.chunk import DocumentChunkResponse
from app.schemas.document import DocumentUploadResponse
from app.services.chunking_service import chunk_document, validate_chunk_config
from app.services.pdf_service import (
    EncryptedPDFError,
    InvalidPDFError,
    extract_pdf_text,
)

router = APIRouter(prefix="/api/documents", tags=["documents"])

MAX_UPLOAD_SIZE = 20 * 1024 * 1024
PDF_MEDIA_TYPES = {"application/pdf", "application/x-pdf", "application/octet-stream"}


async def _extract_uploaded_pdf(file: UploadFile) -> DocumentUploadResponse:
    filename = file.filename or ""

    if not filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
            detail="Only PDF files are accepted.",
        )

    if file.content_type and file.content_type.lower() not in PDF_MEDIA_TYPES:
        raise HTTPException(
            status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
            detail="The uploaded file must be a PDF.",
        )

    try:
        content = await file.read(MAX_UPLOAD_SIZE + 1)
    finally:
        await file.close()

    if not content:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="The uploaded PDF file is empty.",
        )

    if len(content) > MAX_UPLOAD_SIZE:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail="PDF uploads are limited to 20 MB.",
        )

    try:
        return extract_pdf_text(content, filename)
    except EncryptedPDFError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
            detail=str(exc),
        ) from exc
    except InvalidPDFError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
            detail=str(exc),
        ) from exc


@router.post(
    "/upload",
    response_model=DocumentUploadResponse,
    status_code=status.HTTP_200_OK,
)
async def upload_document(
    file: UploadFile = File(...),
) -> DocumentUploadResponse:
    return await _extract_uploaded_pdf(file)


@router.post(
    "/chunk",
    response_model=DocumentChunkResponse,
    status_code=status.HTTP_200_OK,
)
async def chunk_document_upload(
    file: UploadFile = File(...),
    chunk_size: int = Query(default=1000, gt=0),
    chunk_overlap: int = Query(default=200, ge=0),
) -> DocumentChunkResponse:
    try:
        validate_chunk_config(chunk_size, chunk_overlap)
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
            detail=str(exc),
        ) from exc

    extracted_document = await _extract_uploaded_pdf(file)
    return chunk_document(
        pages=extracted_document.pages,
        filename=extracted_document.filename,
        chunk_size=chunk_size,
        chunk_overlap=chunk_overlap,
    )
