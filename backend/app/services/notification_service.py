import logging
from datetime import datetime
from app.models.message import Message

logger = logging.getLogger("portfolio.notifications")

class NotificationService:
    @staticmethod
    def notify_new_contact_message(message: Message) -> None:
        """
        Simulates multi-channel notification (Email / Slack / Telegram webhook fallback).
        In production, this can dispatch to SendGrid, Resend, or AWS SES.
        """
        divider = "=" * 60
        log_message = (
            f"\n{divider}\n"
            f"🚀 [NOTIFICATION DISPATCH] New Contact Inquiry Received!\n"
            f"Timestamp : {datetime.utcnow().strftime('%Y-%m-%d %H:%M:%S UTC')}\n"
            f"From      : {message.name} <{message.email}>\n"
            f"Subject   : {message.subject}\n"
            f"Message   :\n{message.body}\n"
            f"{divider}\n"
        )
        logger.info(log_message)
        print(log_message)

notification_service = NotificationService()

