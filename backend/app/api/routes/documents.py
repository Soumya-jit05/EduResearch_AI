from fastapi import APIRouter, File, HTTPException, UploadFile, status

from app.schemas.document import DocumentUploadResponse
from app.services.pdf_service import (
    EncryptedPDFError,
    InvalidPDFError,
    extract_pdf_text,
)

router = APIRouter(prefix="/api/documents", tags=["documents"])

MAX_UPLOAD_SIZE = 20 * 1024 * 1024
PDF_MEDIA_TYPES = {"application/pdf", "application/x-pdf", "application/octet-stream"}


@router.post(
    "/upload",
    response_model=DocumentUploadResponse,
    status_code=status.HTTP_200_OK,
)
async def upload_document(
    file: UploadFile = File(...),
) -> DocumentUploadResponse:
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
