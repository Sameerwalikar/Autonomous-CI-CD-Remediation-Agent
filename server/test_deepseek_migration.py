"""
Verification tests for the DeepSeek + local FastEmbed migration.
Confirms no OPENAI_API_KEY is required anywhere in config, LLM factories, or embeddings.
"""

import asyncio
import sys
from pathlib import Path
from unittest.mock import patch

import pytest

# Ensure server/ is on sys.path
SERVER_DIR = Path(__file__).resolve().parent
if str(SERVER_DIR) not in sys.path:
    sys.path.insert(0, str(SERVER_DIR))

from config import Settings, get_settings  # noqa: E402


def test_settings_uses_deepseek_and_local_embeddings(monkeypatch):
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    s = Settings(
        _env_file=None,
        deepseek_api_key="ds-test-key",
    )
    assert s.deepseek_api_key == "ds-test-key"
    assert s.deepseek_base_url == "https://api.deepseek.com/v1"
    assert s.coding_model_id == "deepseek-flash"
    assert s.reasoning_model_id == "deepseek-v4-pro"
    assert s.fast_model_id == "deepseek-flash"
    assert s.embedding_model == "BAAI/bge-large-en-v1.5"
    assert not hasattr(s, "openai_api_key")


def test_llm_factories_require_no_openai_key(monkeypatch):
    pytest.importorskip("langchain_openai")
    from agent.graph import get_coding_llm, get_fast_llm, get_reasoning_llm

    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    get_settings.cache_clear()
    monkeypatch.setenv("DEEPSEEK_API_KEY", "ds-test-key")
    monkeypatch.setenv("DEEPSEEK_BASE_URL", "https://api.deepseek.com")

    coding = get_coding_llm()
    reasoning = get_reasoning_llm()
    fast = get_fast_llm()

    assert coding.model_name == "deepseek-flash"
    assert reasoning.model_name == "deepseek-v4-pro"
    assert fast.model_name == "deepseek-flash"
    assert "api.deepseek.com" in str(coding.openai_api_base)
    get_settings.cache_clear()


def test_llm_factory_errors_cleanly_without_deepseek_key(monkeypatch):
    pytest.importorskip("langchain_openai")
    from agent.graph import get_coding_llm

    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    monkeypatch.setenv("DEEPSEEK_API_KEY", "")
    get_settings.cache_clear()

    with pytest.raises(RuntimeError, match="DEEPSEEK_API_KEY"):
        get_coding_llm()
    get_settings.cache_clear()


def test_local_embedder_produces_1024_dims_without_openai_key(monkeypatch):
    from memory import embedder

    monkeypatch.delenv("OPENAI_API_KEY", raising=False)

    class FakeEmbedder:
        def embed(self, texts):
            return [[0.1] * 1024 for _ in texts]

    with patch.object(embedder, "_get_embedder", return_value=FakeEmbedder()):
        vec = asyncio.run(embedder.embed_text("ModuleNotFoundError: No module named 'httpx'"))
        vecs = asyncio.run(embedder.embed_texts(["err1", "err2"]))

    assert len(vec) == 1024
    assert len(vecs) == 2
    assert all(len(v) == 1024 for v in vecs)
