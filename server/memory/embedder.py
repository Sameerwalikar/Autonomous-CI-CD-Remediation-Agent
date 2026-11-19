"""
Local embedding client powered by FastEmbed (ONNX Runtime).
Uses BAAI/bge-large-en-v1.5 (1024-dim) — free, offline-capable, and
directly compatible with the pgvector vector(1024) HNSW schema.
"""

import asyncio
import logging
import threading
from functools import lru_cache

from config import get_settings

logger = logging.getLogger("devops_agent.memory.embedder")

DEFAULT_EMBEDDING_MODEL = "BAAI/bge-large-en-v1.5"
EMBEDDING_DIMENSIONS = 1024

_embed_lock = threading.Lock()


def get_embedding_model_name() -> str:
    """Return the configured local embedding model identifier."""
    return get_settings().embedding_model or DEFAULT_EMBEDDING_MODEL


@lru_cache(maxsize=1)
def _get_embedder(model_name: str):
    """Lazily load and cache the FastEmbed TextEmbedding model."""
    from fastembed import TextEmbedding

    logger.info("Loading local embedding model: %s", model_name)
    return TextEmbedding(model_name=model_name)


def _normalize_dim(vector: list[float]) -> list[float]:
    if len(vector) != EMBEDDING_DIMENSIONS:
        logger.warning(
            "Expected %d dimensions, got %d — truncating/padding",
            EMBEDDING_DIMENSIONS,
            len(vector),
        )
        vector = vector[:EMBEDDING_DIMENSIONS]
        while len(vector) < EMBEDDING_DIMENSIONS:
            vector.append(0.0)
    return vector


def _embed_sync(texts: list[str]) -> list[list[float]]:
    model_name = get_embedding_model_name()
    with _embed_lock:
        embedder = _get_embedder(model_name)
        raw_vectors = list(embedder.embed([t[:8000] for t in texts]))
    return [_normalize_dim([float(x) for x in vec]) for vec in raw_vectors]


async def embed_text(text: str) -> list[float]:
    """Generate a 1024-dim embedding for a single text string locally."""
    vectors = await asyncio.to_thread(_embed_sync, [text])
    return vectors[0]


async def embed_texts(texts: list[str]) -> list[list[float]]:
    """Batch embed multiple texts locally in a worker thread."""
    if not texts:
        return []
    return await asyncio.to_thread(_embed_sync, texts)
