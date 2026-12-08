from typing import List
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.deps import get_current_admin_user
from app.models.user import User
from app.repo.message_repo import message_repo
from app.req.message_schema import MessageCreate, MessageStatusUpdate, MessageOut
from app.services.notification_service import notification_service

router = APIRouter(prefix="/messages", tags=["Messages"])

@router.post("", response_model=MessageOut, status_code=status.HTTP_201_CREATED)
def submit_contact_message(
    message_in: MessageCreate,
    db: Session = Depends(get_db)
):
    """
    Public Contact Form Endpoint.
    Saves inquiry to DB and dispatches notification simulation.
    """
    message = message_repo.create(db, message_in=message_in)
    # Trigger fallback notification simulation
    try:
        notification_service.notify_new_contact_message(message)
    except Exception as e:
        # Don't fail the request if notification simulation encounters an issue
        pass
    return message

@router.get("", response_model=List[MessageOut])
def list_messages(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=100),
    unread_only: bool = Query(False),
    db: Session = Depends(get_db),
    current_admin: User = Depends(get_current_admin_user)
):
    """Admin Endpoint: List all received contact messages."""
    return message_repo.get_all(db, skip=skip, limit=limit, unread_only=unread_only)

@router.patch("/{message_id}/read", response_model=MessageOut)
def toggle_message_read_status(
    message_id: int,
    status_update: MessageStatusUpdate,
    db: Session = Depends(get_db),
    current_admin: User = Depends(get_current_admin_user)
):
    """Admin Endpoint: Mark a contact message as read or unread."""
    message = message_repo.set_read_status(db, message_id=message_id, is_read=status_update.is_read)
    if not message:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Message not found")
    return message

@router.delete("/{message_id}", status_code=status.HTTP_200_OK)
def delete_message(
    message_id: int,
    db: Session = Depends(get_db),
    current_admin: User = Depends(get_current_admin_user)
):
    """Admin Endpoint: Delete a contact message."""
    success = message_repo.delete(db, message_id=message_id)
    if not success:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Message not found")
    return {"message": "Message deleted successfully", "id": message_id}

