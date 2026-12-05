from sqlalchemy import Column, Integer, Text, ForeignKey

from sqlalchemy.orm import relationship

from app.database.base import Base


class Chunk(Base):
    __tablename__ = "chunks"

    id = Column(Integer, primary_key=True, index=True)

    content = Column(Text, nullable=False)

    embedding = Column(Text, nullable=True)

    document_id = Column(Integer, ForeignKey("documents.id"))

    document = relationship("Document", back_populates="chunks")
