"""
Centralised configuration loaded from environment variables.
Uses pydantic-settings so .env files are picked up automatically.
"""

from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    # ── DeepSeek (OpenAI-compatible API) ────────────
    deepseek_api_key: str = ""
    deepseek_base_url: str = "https://api.deepseek.com/v1"

    # ── Model IDs ───────────────────────────────────
    # Coding / fix generation  →  deepseek-flash
    coding_model_id: str = "deepseek-flash"
    # Deep reasoning / PR review  →  deepseek-v4-pro
    reasoning_model_id: str = "deepseek-v4-pro"
    # Fast / cheap tasks (memory distillation)  →  deepseek-flash
    fast_model_id: str = "deepseek-flash"

    # ── Local Embeddings (pgvector 1024-dim) ────────
    embedding_model: str = "BAAI/bge-large-en-v1.5"

    # ── GitHub OAuth ────────────────────────────────────
    github_client_id: str = ""
    github_client_secret: str = ""
    github_webhook_secret: str = ""
    github_token: str = ""  # fallback PAT (optional)

    # ── Webhook ─────────────────────────────────────────
    webhook_base_url: str = ""  # Public URL for webhook callbacks (e.g. ngrok)
    api_base_url: str = "http://localhost:8000"
    frontend_base_url: str = "http://localhost:5173"
    cors_origins: str = "http://localhost:5173,http://localhost:5174"

    # ── Database ────────────────────────────────────────
    database_url: str = ""

    # ── Persistent token encryption ─────────────────────
    # Used to encrypt GitHub tokens stored in PostgreSQL.
    token_encryption_key: str = ""

    # ── App environment ─────────────────────────────────
    # Set to "production" to enable secure=True on session cookies (HTTPS only)
    app_env: str = "development"

    # ── Server ──────────────────────────────────────────
    log_level: str = "info"

    # ── PR Review pipeline thresholds ───────────────────
    pr_review_auto_merge_threshold: int = 75
    pr_review_manual_threshold: int = 50

    # ── Telegram Bot ────────────────────────────────────
    telegram_bot_token: str = ""
    telegram_webhook_secret: str = ""
    telegram_webhook_url: str = ""
    telegram_allowed_user_ids: str = ""

    # ── CD Monitoring ─────────────────────────────────────
    cd_webhook_secret: str = ""

    # AWS (optional)
    aws_access_key_id: str = ""
    aws_secret_access_key: str = ""
    aws_region: str = "us-east-1"

    # Azure (optional)
    azure_tenant_id: str = ""
    azure_client_id: str = ""
    azure_client_secret: str = ""
    azure_subscription_id: str = ""

    # GCP (optional)
    gcp_project_id: str = ""
    google_application_credentials: str = ""

    model_config = {"env_file": ".env", "env_file_encoding": "utf-8", "extra": "ignore"}

    @property
    def telegram_allowed_user_id_list(self) -> list[int]:
        """Parse comma-separated TELEGRAM_ALLOWED_USER_IDS into integer IDs."""
        raw_ids = [chunk.strip() for chunk in self.telegram_allowed_user_ids.split(",") if chunk.strip()]
        parsed: list[int] = []
        for raw in raw_ids:
            try:
                parsed.append(int(raw))
            except ValueError:
                continue
        return parsed

    @property
    def is_production(self) -> bool:
        """True when running in a production environment."""
        return self.app_env.lower() == "production"

    @property
    def cors_origin_list(self) -> list[str]:
        """Parse comma-separated CORS origins for the frontend."""
        return [origin.strip().rstrip("/") for origin in self.cors_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
