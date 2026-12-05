from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.chat_message_api import router as chat_message_router
from app.api.subject_api import router as subject_router

from app.api.document_api import router as document_router

from app.api.chat_api import router as chat_router

from app.api.chat_session_api import router as chat_session_router


from app.models.subject import Subject
from app.models.document import Document
from app.models.chat_session import ChatSession
from app.models.chat_message import ChatMessage

app = FastAPI(
    title="EduGuide API",
    description="AI-Powered Academic Learning Companion",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(subject_router)

app.include_router(document_router)

app.include_router(chat_router)

app.include_router(chat_session_router)

app.include_router(chat_message_router)


@app.get("/")
def root():
    return {"name": "EduGuide", "status": "running", "version": "1.0.0"}
