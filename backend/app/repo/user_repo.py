from typing import Optional
from sqlalchemy.orm import Session
from app.models.user import User
from app.core.security import get_password_hash, verify_password

class UserRepository:
    @staticmethod
    def get_by_id(db: Session, user_id: int) -> Optional[User]:
        return db.query(User).filter(User.id == user_id).first()

    @staticmethod
    def get_by_username(db: Session, username: str) -> Optional[User]:
        return db.query(User).filter(User.username == username).first()

    @staticmethod
    def get_by_email(db: Session, email: str) -> Optional[User]:
        return db.query(User).filter(User.email == email).first()

    @staticmethod
    def create(db: Session, username: str, email: str, password: str, is_superuser: bool = False) -> User:
        hashed_password = get_password_hash(password)
        db_user = User(
            username=username,
            email=email,
            hashed_password=hashed_password,
            is_superuser=is_superuser,
            is_active=True
        )
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        return db_user

    @staticmethod
    def sync_admin_credentials(db: Session, user: User, email: str, password: str) -> bool:
        """Sync admin email/password from environment configuration if changed."""
        updated = False
        if password and not verify_password(password, user.hashed_password):
            user.hashed_password = get_password_hash(password)
            updated = True
        if email and user.email != email:
            user.email = email
            updated = True
        if updated:
            db.add(user)
            db.commit()
            db.refresh(user)
        return updated

    @staticmethod
    def authenticate(db: Session, username: str, password: str) -> Optional[User]:
        user = UserRepository.get_by_username(db, username)
        if not user:
            return None
        if not verify_password(password, user.hashed_password):
            return None
        return user

user_repo = UserRepository()

