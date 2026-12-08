from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime, JSON
from app.core.database import Base

class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(150), nullable=False, index=True)
    description = Column(Text, nullable=False)
    detailed_markdown = Column(Text, nullable=True)
    image_url = Column(String(500), nullable=True)
    live_link = Column(String(500), nullable=True)
    github_link = Column(String(500), nullable=True)
    tech_stack = Column(JSON, nullable=False, default=list)  # e.g., ["Next.js", "FastAPI", "PostgreSQL", "Docker"]
    category = Column(String(50), nullable=False, default="Full-Stack", index=True)  # Frontend, Backend, Full-Stack, AI/ML, DevOps
    is_featured = Column(Boolean, default=False, index=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

