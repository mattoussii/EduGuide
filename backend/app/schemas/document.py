from pydantic import BaseModel
from datetime import datetime


class DocumentResponse(BaseModel):
    id: int
    title: str
    filename: str
    file_type: str
    file_path: str
    document_type: str
    uploaded_at: datetime
    processed: bool
    subject_id: int

    class Config:
        from_attributes = True
