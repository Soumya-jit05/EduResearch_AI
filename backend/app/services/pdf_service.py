import pymupdf

from app.schemas.document import DocumentPage, DocumentUploadResponse

OCR_NOT_SUPPORTED_MESSAGE = (
    "No extractable text was found. OCR is not yet supported for scanned PDFs."
)


class InvalidPDFError(Exception):
    """Raised when uploaded bytes cannot be read as a valid PDF."""


class EncryptedPDFError(Exception):
    """Raised when a PDF requires a password."""


def _extract_page_text(document: pymupdf.Document) -> list[DocumentPage]:
    pages: list[DocumentPage] = []

    for page_index in range(document.page_count):
        try:
            page_text = document[page_index].get_text("text")
        except (RuntimeError, ValueError) as exc:
            raise InvalidPDFError(
                "The PDF is corrupted or contains an unreadable page."
            ) from exc

        pages.append(
            DocumentPage(
                page_number=page_index + 1,
                text=page_text,
            )
        )

    return pages


def extract_pdf_text(
    pdf_bytes: bytes,
    filename: str,
) -> DocumentUploadResponse:
    document: pymupdf.Document | None = None

    try:
        document = pymupdf.open(stream=pdf_bytes, filetype="pdf")

        if document.is_encrypted or document.needs_pass:
            raise EncryptedPDFError(
                "Encrypted PDFs are not supported. Upload an unencrypted PDF."
            )

        pages = _extract_page_text(document)
    except (pymupdf.FileDataError, pymupdf.EmptyFileError) as exc:
        raise InvalidPDFError(
            "The uploaded file is not a readable PDF or is corrupted."
        ) from exc
    finally:
        if document is not None:
            document.close()

    total_characters = sum(len(page.text) for page in pages)
    message = OCR_NOT_SUPPORTED_MESSAGE if total_characters == 0 else None

    return DocumentUploadResponse(
        filename=filename,
        total_pages=len(pages),
        total_characters=total_characters,
        pages=pages,
        message=message,
    )
