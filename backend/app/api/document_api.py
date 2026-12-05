import os
import shutil

from app.models.chunk import Chunk
from fastapi.responses import FileResponse
from app.services.chunk_service import split_into_chunks

from fastapi import APIRouter, UploadFile, File, Form, Depends, HTTPException

from fastapi.responses import FileResponse

from sqlalchemy.orm import Session

from app.database.dependencies import get_db

from app.models.document import Document

from app.schemas.document import DocumentResponse

from app.services.pdf_service import extract_text_from_pdf
from app.services.docx_service import extract_text_from_docx
from app.services.pptx_service import extract_text_from_pptx

from app.services.embedding_service import create_embedding

from app.services.search_service import search_documents, search_documents_by_subject

router = APIRouter(prefix="/documents", tags=["Documents"])


@router.post("/upload")
def upload_document(
    file: UploadFile = File(...),
    title: str = Form(...),
    document_type: str = Form(...),
    subject_id: int = Form(...),
    db: Session = Depends(get_db),
):
    os.makedirs("uploads", exist_ok=True)

    file_path = os.path.join("uploads", file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    file_extension = file.filename.split(".")[-1].lower()

    content = ""

    if file_extension == "pdf":
        content = extract_text_from_pdf(file_path)

    elif file_extension == "docx":
        content = extract_text_from_docx(file_path)

    elif file_extension == "pptx":
        content = extract_text_from_pptx(file_path)

    embedding = None

    if content:
        embedding = create_embedding(content[:5000])

    document = Document(
        title=title,
        filename=file.filename,
        file_type=file_extension,
        file_path=file_path,
        document_type=document_type,
        content=content,
        embedding=embedding,
        subject_id=subject_id,
        processed=True,
    )

    db.add(document)
    db.commit()
    db.refresh(document)

    chunks = split_into_chunks(content)

    for chunk_content in chunks:

        chunk_embedding = create_embedding(chunk_content)

        chunk = Chunk(
            content=chunk_content, embedding=chunk_embedding, document_id=document.id
        )

        db.add(chunk)

    db.commit()

    return {
        "message": "Document uploaded successfully",
        "document_id": document.id,
        "characters_extracted": len(content),
    }


@router.get("/", response_model=list[DocumentResponse])
def get_documents(db: Session = Depends(get_db)):
    return db.query(Document).all()


@router.get("/search/{query}")
def search_document_content(query: str, db: Session = Depends(get_db)):
    return search_documents(db=db, query=query)


@router.get("/subject/{subject_id}/search/{query}")
def search_in_subject(subject_id: int, query: str, db: Session = Depends(get_db)):
    return search_documents_by_subject(db=db, subject_id=subject_id, query=query)


@router.get("/subject/{subject_id}")
def get_subject_documents(subject_id: int, db: Session = Depends(get_db)):
    documents = db.query(Document).filter(Document.subject_id == subject_id).all()

    result = {
        "cours": [],
        "td": [],
        "tp": [],
        "exam": [],
        "resume": [],
    }

    for doc in documents:

        item = {
            "id": doc.id,
            "title": doc.title,
            "file_type": doc.file_type,
            "document_type": doc.document_type,
        }

        doc_type = (doc.document_type or "").lower()

        if doc_type in ["cour", "cours"]:
            result["cours"].append(item)

        elif doc_type == "td":
            result["td"].append(item)

        elif doc_type == "tp":
            result["tp"].append(item)

        elif doc_type in ["exam", "examen"]:
            result["exam"].append(item)

        elif doc_type in ["resume", "résumé"]:
            result["resume"].append(item)

        else:
            result["cours"].append(item)

    return result


@router.get("/{document_id}/file")
def get_document_file(document_id: int, db: Session = Depends(get_db)):
    document = db.query(Document).filter(Document.id == document_id).first()

    if not document:
        raise HTTPException(status_code=404, detail="Document not found")

    return FileResponse(
        path=document.file_path,
        media_type="application/pdf",
        headers={"Content-Disposition": f'inline; filename="{document.filename}"'},
    )


@router.get("/{document_id}/content")
def get_document_content(document_id: int, db: Session = Depends(get_db)):
    document = db.query(Document).filter(Document.id == document_id).first()

    if not document:
        return {"error": "Document not found"}

    return {
        "id": document.id,
        "title": document.title,
        "characters": len(document.content or ""),
        "content": document.content,
    }


@router.get("/embedding/{document_id}")
def get_embedding(document_id: int, db: Session = Depends(get_db)):
    document = db.query(Document).filter(Document.id == document_id).first()

    if not document:
        return {"error": "Document not found"}

    return {
        "id": document.id,
        "has_embedding": document.embedding is not None,
        "embedding_length": len(document.embedding or ""),
    }


@router.get("/chunks/{document_id}")
def get_document_chunks(document_id: int, db: Session = Depends(get_db)):
    chunks = db.query(Chunk).filter(Chunk.document_id == document_id).all()

    return {"document_id": document_id, "chunk_count": len(chunks)}


@router.delete("/{document_id}")
def delete_document(document_id: int, db: Session = Depends(get_db)):
    document = db.query(Document).filter(Document.id == document_id).first()

    if not document:
        raise HTTPException(status_code=404, detail="Document not found")

    if document.file_path and os.path.exists(document.file_path):
        os.remove(document.file_path)

    db.delete(document)
    db.commit()

    return {"message": "Document deleted successfully", "document_id": document_id}
