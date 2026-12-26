import unittest
from unittest.mock import Mock, patch

from app.schemas.chunk import DocumentChunk
from app.services import embedding_service


class FakeEmbedding:
    def __init__(self, values: list[float] | list[list[float]]) -> None:
        self.values = values

    def tolist(self) -> list[float] | list[list[float]]:
        return self.values

    def __iter__(self):
        return iter(self.values)


class EmbeddingServiceTests(unittest.TestCase):
    def setUp(self) -> None:
        embedding_service._model = None

    def tearDown(self) -> None:
        embedding_service._model = None

    def test_single_text_embedding(self) -> None:
        model = Mock()
        model.encode.return_value = FakeEmbedding([0.1, 0.2, 0.3])

        with patch(
            "app.services.embedding_service.SentenceTransformer",
            return_value=model,
        ) as constructor:
            result = embedding_service.generate_embedding("AI research")

        self.assertEqual(result, [0.1, 0.2, 0.3])
        self.assertTrue(all(isinstance(value, float) for value in result))
        constructor.assert_called_once_with(
            embedding_service.MODEL_NAME,
            device="cpu",
        )

    def test_multiple_chunk_embeddings(self) -> None:
        model = Mock()
        model.encode.return_value = FakeEmbedding(
            [[0.1, 0.2], [0.3, 0.4]]
        )
        chunks = [
            DocumentChunk(
                filename="research.pdf",
                page_number=1,
                chunk_index=0,
                text="First chunk",
            ),
            DocumentChunk(
                filename="research.pdf",
                page_number=2,
                chunk_index=1,
                text="Second chunk",
            ),
        ]

        with patch(
            "app.services.embedding_service.SentenceTransformer",
            return_value=model,
        ):
            result = embedding_service.generate_embeddings(chunks)

        self.assertEqual(
            [item["embedding"] for item in result],
            [[0.1, 0.2], [0.3, 0.4]],
        )
        model.encode.assert_called_once_with(
            ["First chunk", "Second chunk"],
            convert_to_numpy=True,
            show_progress_bar=False,
        )

    def test_embedding_dimension_consistency(self) -> None:
        dimension = 384
        model = Mock()
        model.encode.return_value = FakeEmbedding(
            [[0.0] * dimension, [0.5] * dimension]
        )
        chunks = [
            DocumentChunk(
                filename="research.pdf",
                page_number=1,
                chunk_index=index,
                text=text,
            )
            for index, text in enumerate(["First", "Second"])
        ]

        with patch(
            "app.services.embedding_service.SentenceTransformer",
            return_value=model,
        ):
            result = embedding_service.generate_embeddings(chunks)

        self.assertEqual(
            {len(item["embedding"]) for item in result},
            {dimension},
        )

    def test_empty_input_returns_empty_list(self) -> None:
        with patch(
            "app.services.embedding_service.SentenceTransformer"
        ) as constructor:
            result = embedding_service.generate_embeddings([])

        self.assertEqual(result, [])
        constructor.assert_not_called()

    def test_empty_text_raises_value_error(self) -> None:
        with self.assertRaisesRegex(ValueError, "text must not be empty"):
            embedding_service.generate_embedding("   ")

    def test_metadata_preservation(self) -> None:
        model = Mock()
        model.encode.return_value = FakeEmbedding([[0.1, 0.2]])
        chunk = DocumentChunk(
            filename="research.pdf",
            page_number=4,
            chunk_index=7,
            text="Preserve metadata",
        )

        with patch(
            "app.services.embedding_service.SentenceTransformer",
            return_value=model,
        ):
            result = embedding_service.generate_embeddings([chunk])

        self.assertEqual(
            result[0],
            {
                "filename": "research.pdf",
                "page_number": 4,
                "chunk_index": 7,
                "embedding": [0.1, 0.2],
            },
        )

    def test_model_is_loaded_lazily_and_reused(self) -> None:
        model = Mock()
        model.encode.side_effect = [
            FakeEmbedding([0.1]),
            FakeEmbedding([0.2]),
        ]

        with patch(
            "app.services.embedding_service.SentenceTransformer",
            return_value=model,
        ) as constructor:
            embedding_service.generate_embedding("First")
            embedding_service.generate_embedding("Second")

        constructor.assert_called_once_with(
            embedding_service.MODEL_NAME,
            device="cpu",
        )
        self.assertEqual(model.encode.call_count, 2)


if __name__ == "__main__":
    unittest.main()
