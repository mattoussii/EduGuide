from pydantic import BaseModel


class ChatRequest(BaseModel):
    session_id: int
    question: str
    subject_id: int | None = None


class ChatResponse(BaseModel):
    answer: str
