import unittest

from app.schemas.document import DocumentPage
from app.services.chunking_service import clean_text, chunk_document


class ChunkingServiceTests(unittest.TestCase):
    def test_clean_text_normalizes_whitespace(self) -> None:
        self.assertEqual(
            clean_text("  Alpha\r\n\tbeta   gamma\n "),
            "Alpha beta gamma",
        )

    def test_chunking_uses_overlap_without_losing_text(self) -> None:
        response = chunk_document(
            pages=[DocumentPage(page_number=1, text="abcdefghijklmno")],
            filename="notes.pdf",
            chunk_size=7,
            chunk_overlap=3,
        )

        self.assertEqual(
            [chunk.text for chunk in response.chunks],
            ["abcdefg", "efghijk", "ijklmno"],
        )
        self.assertEqual(
            [chunk.chunk_index for chunk in response.chunks],
            [0, 1, 2],
        )

    def test_chunking_prefers_sentence_boundary(self) -> None:
        response = chunk_document(
            pages=[
                DocumentPage(
                    page_number=3,
                    text="Alpha beta. Gamma delta. Epsilon zeta.",
                )
            ],
            filename="research.pdf",
            chunk_size=24,
            chunk_overlap=5,
        )

        self.assertEqual(response.chunks[0].text, "Alpha beta.")
        self.assertTrue(response.chunks[0].text.endswith("."))
        self.assertEqual(response.chunks[0].page_number, 3)
        self.assertEqual(response.chunks[0].filename, "research.pdf")

    def test_sentence_regex_handles_closing_quotes_and_brackets(self) -> None:
        for text, expected in (
            ('Alpha beta." Gamma delta.', 'Alpha beta."'),
            ("Alpha beta.) Gamma delta.", "Alpha beta.)"),
        ):
            with self.subTest(text=text):
                response = chunk_document(
                    pages=[DocumentPage(page_number=1, text=text)],
                    filename="quotes.pdf",
                    chunk_size=24,
                    chunk_overlap=0,
                )
                self.assertEqual(response.chunks[0].text, expected)

    def test_early_sentence_boundary_with_large_overlap(self) -> None:
        response = chunk_document(
            pages=[
                DocumentPage(
                    page_number=4,
                    text="Alpha beta. " + ("x" * 40),
                )
            ],
            filename="early-boundary.pdf",
            chunk_size=20,
            chunk_overlap=15,
        )

        self.assertGreater(len(response.chunks), 1)
        self.assertEqual(len(response.chunks), 7)

    def test_long_text_without_sentence_boundaries(self) -> None:
        response = chunk_document(
            pages=[
                DocumentPage(
                    page_number=2,
                    text="alpha beta gamma delta epsilon zeta eta theta " * 8,
                )
            ],
            filename="word-boundaries.pdf",
            chunk_size=100,
            chunk_overlap=20,
        )

        self.assertTrue(
            all(len(chunk.text) <= 100 for chunk in response.chunks)
        )
        self.assertEqual(len(response.chunks), 5)

    def test_overlap_starts_at_word_boundary(self) -> None:
        text = (
            "alpha beta gamma delta epsilon zeta eta theta "
            "iota kappa lambda mu nu xi omicron pi"
        )
        response = chunk_document(
            pages=[DocumentPage(page_number=6, text=text)],
            filename="word-boundary.pdf",
            chunk_size=30,
            chunk_overlap=12,
        )

        original_words = set(text.split())
        self.assertGreater(len(response.chunks), 2)
        self.assertTrue(
            all(
                chunk.text.split()[0] in original_words
                for chunk in response.chunks
            )
        )

    def test_overlap_uses_nearest_word_boundary_backward(self) -> None:
        response = chunk_document(
            pages=[
                DocumentPage(
                    page_number=8,
                    text="alpha beta gamma delta epsilon",
                )
            ],
            filename="nearest-boundary.pdf",
            chunk_size=17,
            chunk_overlap=8,
        )

        self.assertEqual(
            [chunk.text for chunk in response.chunks],
            [
                "alpha beta gamma",
                "beta gamma delta",
                "gamma delta",
                "delta epsilon",
            ],
        )

    def test_long_word_uses_hard_character_splitting(self) -> None:
        response = chunk_document(
            pages=[DocumentPage(page_number=5, text="x" * 250)],
            filename="long-word.pdf",
            chunk_size=100,
            chunk_overlap=20,
        )

        self.assertEqual(
            [len(chunk.text) for chunk in response.chunks],
            [100, 100, 90],
        )
        self.assertEqual(
            response.chunks[0].text[-20:],
            response.chunks[1].text[:20],
        )

    def test_exact_overlap_behavior(self) -> None:
        response = chunk_document(
            pages=[DocumentPage(page_number=1, text="abcdefghijklmno")],
            filename="exact-overlap.pdf",
            chunk_size=7,
            chunk_overlap=3,
        )

        self.assertEqual(
            [chunk.text for chunk in response.chunks],
            ["abcdefg", "efghijk", "ijklmno"],
        )
        self.assertEqual(response.chunks[0].text[-3:], "efg")
        self.assertEqual(response.chunks[1].text[:3], "efg")

    def test_no_text_loss_for_cleaned_text(self) -> None:
        cleaned = clean_text(
            "Alpha beta. " + ("x" * 40) + "\n" + ("y" * 40)
        )
        response = chunk_document(
            pages=[DocumentPage(page_number=7, text=cleaned)],
            filename="no-loss.pdf",
            chunk_size=20,
            chunk_overlap=15,
        )

        chunked_characters = "".join(
            "".join(chunk.text.split()) for chunk in response.chunks
        )
        original_characters = "".join(cleaned.split())

        self.assertTrue(
            all(
                character in chunked_characters
                for character in original_characters
            )
        )

    def test_chunk_size_upper_limit(self) -> None:
        response = chunk_document(
            pages=[
                DocumentPage(
                    page_number=9,
                    text="A sentence. " + ("b" * 200),
                )
            ],
            filename="size-limit.pdf",
            chunk_size=50,
            chunk_overlap=10,
        )

        self.assertTrue(
            all(len(chunk.text) <= 50 for chunk in response.chunks)
        )

    def test_chunk_index_is_global_across_pages(self) -> None:
        response = chunk_document(
            pages=[
                DocumentPage(page_number=1, text="Page one"),
                DocumentPage(page_number=2, text="Page two"),
            ],
            filename="paper.pdf",
            chunk_size=100,
            chunk_overlap=0,
        )

        self.assertEqual(
            [(chunk.page_number, chunk.chunk_index) for chunk in response.chunks],
            [(1, 0), (2, 1)],
        )

    def test_empty_pages_are_skipped(self) -> None:
        response = chunk_document(
            pages=[
                DocumentPage(page_number=1, text=""),
                DocumentPage(page_number=2, text=" \n\t "),
                DocumentPage(page_number=3, text="Content"),
            ],
            filename="empty-pages.pdf",
        )

        self.assertEqual(response.total_chunks, 1)
        self.assertEqual(response.chunks[0].page_number, 3)
        self.assertEqual(response.chunks[0].chunk_index, 0)

    def test_empty_document_returns_no_chunks_gracefully(self) -> None:
        response = chunk_document(
            pages=[],
            filename="empty.pdf",
        )

        self.assertEqual(response.total_chunks, 0)
        self.assertEqual(response.chunks, [])
        self.assertIsNotNone(response.message)

    def test_invalid_chunk_configuration_raises_value_error(self) -> None:
        invalid_configs = [(0, 0), (-1, 0), (10, -1), (10, 10), (10, 11)]

        for chunk_size, chunk_overlap in invalid_configs:
            with self.subTest(
                chunk_size=chunk_size,
                chunk_overlap=chunk_overlap,
            ):
                with self.assertRaises(ValueError):
                    chunk_document(
                        pages=[],
                        filename="invalid.pdf",
                        chunk_size=chunk_size,
                        chunk_overlap=chunk_overlap,
                    )


if __name__ == "__main__":
    unittest.main()
