from typing import List, Optional
from sqlalchemy.orm import Session
from app.models.message import Message
from app.req.message_schema import MessageCreate

class MessageRepository:
    @staticmethod
    def get_all(db: Session, skip: int = 0, limit: int = 100, unread_only: bool = False) -> List[Message]:
        query = db.query(Message)
        if unread_only:
            query = query.filter(Message.is_read == False)
        return query.order_by(Message.created_at.desc()).offset(skip).limit(limit).all()

    @staticmethod
    def get_by_id(db: Session, message_id: int) -> Optional[Message]:
        return db.query(Message).filter(Message.id == message_id).first()

    @staticmethod
    def create(db: Session, message_in: MessageCreate) -> Message:
        db_message = Message(
            name=message_in.name,
            email=message_in.email,
            subject=message_in.subject,
            body=message_in.body,
            is_read=False
        )
        db.add(db_message)
        db.commit()
        db.refresh(db_message)
        return db_message

    @staticmethod
    def set_read_status(db: Session, message_id: int, is_read: bool) -> Optional[Message]:
        db_message = db.query(Message).filter(Message.id == message_id).first()
        if not db_message:
            return None
        db_message.is_read = is_read
        db.commit()
        db.refresh(db_message)
        return db_message

    @staticmethod
    def delete(db: Session, message_id: int) -> bool:
        db_message = db.query(Message).filter(Message.id == message_id).first()
        if not db_message:
            return False
        db.delete(db_message)
        db.commit()
        return True

    @staticmethod
    def count(db: Session) -> int:
        return db.query(Message).count()

    @staticmethod
    def count_unread(db: Session) -> int:
        return db.query(Message).filter(Message.is_read == False).count()

message_repo = MessageRepository()

