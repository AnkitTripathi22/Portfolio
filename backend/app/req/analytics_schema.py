from datetime import datetime
from typing import List, Dict, Any
from pydantic import BaseModel, Field

class AnalyticsTrackRequest(BaseModel):
    page_name: str = Field(default="home", max_length=100)

class AnalyticsOut(BaseModel):
    id: int
    page_name: str
    view_count: int
    last_updated: datetime

    class Config:
        from_attributes = True

class AnalyticsSummaryResponse(BaseModel):
    total_views: int
    total_projects: int
    total_messages: int
    unread_messages: int
    page_breakdown: List[AnalyticsOut]

