from datetime import datetime
from typing import Optional
from pydantic import BaseModel, EmailStr, Field

class MessageCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    subject: str = Field(..., min_length=2, max_length=200)
    body: str = Field(..., min_length=5)

class MessageStatusUpdate(BaseModel):
    is_read: bool

class MessageOut(BaseModel):
    id: int
    name: str
    email: str
    subject: str
    body: str
    is_read: bool
    created_at: datetime

    class Config:
        from_attributes = True

