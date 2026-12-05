from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.database.dependencies import get_db

from app.models.chat_session import ChatSession
from app.models.chat_message import ChatMessage

from app.schemas.chat import ChatRequest

from app.services.chat_service import answer_question

router = APIRouter(prefix="/chat", tags=["Chat"])


@router.post("/message")
def send_message(request: ChatRequest, db: Session = Depends(get_db)):
    session = db.query(ChatSession).filter(ChatSession.id == request.session_id).first()

    if not session:
        return {"error": "Session not found"}

    user_message = ChatMessage(
        session_id=request.session_id, role="user", content=request.question
    )

    db.add(user_message)
    db.commit()

    answer = answer_question(
        db=db, question=request.question, subject_id=request.subject_id
    )

    assistant_message = ChatMessage(
        session_id=request.session_id, role="assistant", content=answer
    )

    db.add(assistant_message)
    db.commit()

    return {"answer": answer}
