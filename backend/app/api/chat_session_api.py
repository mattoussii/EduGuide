from fastapi import APIRouter, Depends, HTTPException

from sqlalchemy.orm import Session

from app.database.dependencies import get_db

from app.models.chat_session import ChatSession

router = APIRouter(prefix="/chat-session", tags=["Chat Sessions"])


@router.post("/")
def create_session(title: str, db: Session = Depends(get_db)):
    session = ChatSession(title=title)

    db.add(session)
    db.commit()
    db.refresh(session)

    return session


@router.get("/")
def get_sessions(db: Session = Depends(get_db)):
    return db.query(ChatSession).order_by(ChatSession.created_at.desc()).all()


@router.put("/{session_id}")
def rename_session(session_id: int, title: str, db: Session = Depends(get_db)):
    session = db.query(ChatSession).filter(ChatSession.id == session_id).first()

    if not session:
        raise HTTPException(status_code=404, detail="Session not found")

    session.title = title

    db.commit()
    db.refresh(session)

    return session


@router.delete("/{session_id}")
def delete_session(session_id: int, db: Session = Depends(get_db)):
    session = db.query(ChatSession).filter(ChatSession.id == session_id).first()

    if not session:
        raise HTTPException(status_code=404, detail="Session not found")

    db.delete(session)
    db.commit()

    return {"message": "Session deleted successfully"}
