import json
import logging
import secrets
from typing import Annotated, List, Union
from pydantic import field_validator, model_validator
from pydantic_settings import BaseSettings, NoDecode

logger = logging.getLogger(__name__)

_DEFAULT_DEV_SECRET = "change-me-in-production-use-at-least-32-random-chars"


class Settings(BaseSettings):
    PROJECT_NAME: str = "Developer Portfolio & Analytics API"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api"

    # Security & JWT (set SECRET_KEY via environment variables in production)
    SECRET_KEY: str = _DEFAULT_DEV_SECRET
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days

    # Admin Seed Credentials (set via environment variables)
    ADMIN_USERNAME: str = "admin"
    ADMIN_PASSWORD: str = ""
    ADMIN_EMAIL: str = "admin@developerportfolio.local"

    # Database
    POSTGRES_SERVER: str = "localhost"
    POSTGRES_USER: str = "postgres"
    POSTGRES_PASSWORD: str = "postgres"
    POSTGRES_DB: str = "portfolio_db"
    POSTGRES_PORT: str = "5432"

    DATABASE_URL: str = ""

    # Fallback SQLite for local testing without Postgres
    USE_SQLITE_FALLBACK: bool = True
    SQLITE_URL: str = "sqlite:///./portfolio.db"

    # CORS - accepts JSON array, comma-separated URLs, or "*"
    BACKEND_CORS_ORIGINS: Annotated[List[str], NoDecode] = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost",
        "http://127.0.0.1",
    ]

    @field_validator("BACKEND_CORS_ORIGINS", mode="before")
    @classmethod
    def assemble_cors_origins(cls, v: Union[str, List[str]]) -> List[str]:
        if isinstance(v, str):
            val = v.strip()
            if not val:
                return []
            if val.startswith("["):
                return json.loads(val)
            return [origin.strip().rstrip("/") for origin in val.split(",") if origin.strip()]
        if isinstance(v, list):
            return [str(origin).strip().rstrip("/") for origin in v if str(origin).strip()]
        return v

    @field_validator("DATABASE_URL", mode="before")
    @classmethod
    def normalize_db_url(cls, v: str) -> str:
        if isinstance(v, str):
            val = v.strip()
            if val.startswith("postgres://"):
                return val.replace("postgres://", "postgresql+psycopg2://", 1)
            if val.startswith("postgresql://"):
                return val.replace("postgresql://", "postgresql+psycopg2://", 1)
            return val
        return v

    @model_validator(mode="after")
    def finalize_settings(self) -> "Settings":
        if not self.DATABASE_URL:
            self.DATABASE_URL = (
                f"postgresql+psycopg2://{self.POSTGRES_USER}:{self.POSTGRES_PASSWORD}"
                f"@{self.POSTGRES_SERVER}:{self.POSTGRES_PORT}/{self.POSTGRES_DB}"
            )
        elif self.DATABASE_URL.startswith("postgres://"):
            self.DATABASE_URL = self.DATABASE_URL.replace("postgres://", "postgresql+psycopg2://", 1)
        elif self.DATABASE_URL.startswith("postgresql://"):
            self.DATABASE_URL = self.DATABASE_URL.replace("postgresql://", "postgresql+psycopg2://", 1)

        if not self.USE_SQLITE_FALLBACK:
            if not self.SECRET_KEY or self.SECRET_KEY == _DEFAULT_DEV_SECRET:
                logger.warning(
                    "SECURITY WARNING: SECRET_KEY not set in production mode; generating an ephemeral runtime key."
                )
                self.SECRET_KEY = secrets.token_urlsafe(32)
            if not self.ADMIN_PASSWORD:
                logger.warning("ADMIN_PASSWORD is not set; automatic admin seeding will be skipped.")

        return self

    class Config:
        case_sensitive = True
        env_file = ".env"
        extra = "allow"


settings = Settings()
