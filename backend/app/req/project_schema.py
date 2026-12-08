from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, Field

class ProjectBase(BaseModel):
    title: str = Field(..., min_length=2, max_length=150)
    description: str = Field(..., min_length=5)
    detailed_markdown: Optional[str] = None
    image_url: Optional[str] = None
    live_link: Optional[str] = None
    github_link: Optional[str] = None
    tech_stack: List[str] = Field(default_factory=list)
    category: str = Field(default="Full-Stack", max_length=50)
    is_featured: bool = False

class ProjectCreate(ProjectBase):
    pass

class ProjectUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=2, max_length=150)
    description: Optional[str] = None
    detailed_markdown: Optional[str] = None
    image_url: Optional[str] = None
    live_link: Optional[str] = None
    github_link: Optional[str] = None
    tech_stack: Optional[List[str]] = None
    category: Optional[str] = None
    is_featured: Optional[bool] = None

class ProjectOut(ProjectBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

