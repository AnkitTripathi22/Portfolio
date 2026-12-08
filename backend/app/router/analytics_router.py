from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.deps import get_current_admin_user
from app.models.user import User
from app.repo.analytics_repo import analytics_repo
from app.req.analytics_schema import AnalyticsTrackRequest, AnalyticsOut, AnalyticsSummaryResponse

router = APIRouter(prefix="/analytics", tags=["Analytics"])

@router.post("", response_model=AnalyticsOut, status_code=status.HTTP_200_OK)
def track_page_view(
    track_in: AnalyticsTrackRequest,
    db: Session = Depends(get_db)
):
    """Public Endpoint: Increment and record page views."""
    return analytics_repo.track_view(db, page_name=track_in.page_name)

@router.get("", response_model=List[AnalyticsOut])
def get_analytics(
    db: Session = Depends(get_db)
):
    """Retrieve all page view records."""
    return analytics_repo.get_all(db)

@router.get("/summary", response_model=AnalyticsSummaryResponse)
def get_analytics_summary(
    db: Session = Depends(get_db),
    current_admin: User = Depends(get_current_admin_user)
):
    """Admin Endpoint: Aggregate metrics for the admin dashboard."""
    return analytics_repo.get_summary(db)

