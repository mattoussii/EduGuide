from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Boolean, Text

from sqlalchemy.orm import relationship

from datetime import datetime

from app.database.base import Base


class Document(Base):
    __tablename__ = "documents"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String, nullable=False)

    filename = Column(String, nullable=False)

    file_type = Column(String, nullable=False)

    file_path = Column(String, nullable=False)

    document_type = Column(String, nullable=False)

    content = Column(Text, nullable=True)

    embedding = Column(Text, nullable=True)

    uploaded_at = Column(DateTime, default=datetime.utcnow)

    processed = Column(Boolean, default=False)

    subject_id = Column(Integer, ForeignKey("subjects.id"))

    subject = relationship("Subject", back_populates="documents")

    chunks = relationship(
        "Chunk", back_populates="document", cascade="all, delete-orphan"
    )
