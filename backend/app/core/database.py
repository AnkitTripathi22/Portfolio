import time
import logging
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker, Session
from app.core.config import settings

logger = logging.getLogger(__name__)

Base = declarative_base()

def get_engine():
    """Attempt connecting to PostgreSQL, with graceful fallback to SQLite if configured."""
    db_url = settings.DATABASE_URL
    max_retries = 2
    retry_delay = 1

    # Try PostgreSQL first
    for attempt in range(1, max_retries + 1):
        try:
            engine = create_engine(
                db_url,
                pool_pre_ping=True,
                pool_size=10,
                max_overflow=20
            )
            # Test connection
            with engine.connect() as conn:
                logger.info("Successfully connected to primary database: %s", db_url.split('@')[-1])
            return engine
        except Exception as e:
            logger.warning(
                "Database connection attempt %d/%d failed: %s",
                attempt, max_retries, str(e)
            )
            if attempt < max_retries:
                time.sleep(retry_delay)
            else:
                if settings.USE_SQLITE_FALLBACK and "sqlite" not in db_url:
                    logger.warning("Falling back to local SQLite database: %s", settings.SQLITE_URL)
                    return create_engine(
                        settings.SQLITE_URL,
                        connect_args={"check_same_thread": False}
                    )
                raise e

engine = get_engine()
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

