from datetime import datetime
from typing import List, Optional, Dict, Any
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.models.analytics import Analytics
from app.models.project import Project
from app.models.message import Message

class AnalyticsRepository:
    @staticmethod
    def track_view(db: Session, page_name: str = "home") -> Analytics:
        clean_page = page_name.strip().lower() or "home"
        record = db.query(Analytics).filter(Analytics.page_name == clean_page).first()
        if not record:
            record = Analytics(page_name=clean_page, view_count=1, last_updated=datetime.utcnow())
            db.add(record)
        else:
            record.view_count += 1
            record.last_updated = datetime.utcnow()
        db.commit()
        db.refresh(record)
        return record

    @staticmethod
    def get_all(db: Session) -> List[Analytics]:
        return db.query(Analytics).order_by(Analytics.view_count.desc()).all()

    @staticmethod
    def get_summary(db: Session) -> Dict[str, Any]:
        total_views = db.query(func.coalesce(func.sum(Analytics.view_count), 0)).scalar() or 0
        total_projects = db.query(Project).count()
        total_messages = db.query(Message).count()
        unread_messages = db.query(Message).filter(Message.is_read == False).count()
        breakdown = db.query(Analytics).order_by(Analytics.view_count.desc()).all()

        return {
            "total_views": int(total_views),
            "total_projects": total_projects,
            "total_messages": total_messages,
            "unread_messages": unread_messages,
            "page_breakdown": breakdown
        }

analytics_repo = AnalyticsRepository()

