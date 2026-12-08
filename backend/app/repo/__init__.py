from app.repo.user_repo import user_repo, UserRepository
from app.repo.project_repo import project_repo, ProjectRepository
from app.repo.message_repo import message_repo, MessageRepository
from app.repo.analytics_repo import analytics_repo, AnalyticsRepository

__all__ = [
    "user_repo", "UserRepository",
    "project_repo", "ProjectRepository",
    "message_repo", "MessageRepository",
    "analytics_repo", "AnalyticsRepository"
]

