from sqlalchemy.orm import Session

from app.models.chunk import Chunk
from app.models.document import Document

from app.services.embedding_service import (
    text_to_vector,
    json_to_vector,
    compare_embeddings,
)


def search_documents(db: Session, query: str, limit: int = 5):
    query_embedding = text_to_vector(query)

    documents = db.query(Document).all()

    results = []

    for document in documents:

        if not document.embedding:
            continue

        document_embedding = json_to_vector(document.embedding)

        score = compare_embeddings(query_embedding, document_embedding)

        results.append(
            {
                "id": document.id,
                "title": document.title,
                "document_type": document.document_type,
                "subject_id": document.subject_id,
                "similarity": float(score),
            }
        )

    results.sort(key=lambda x: x["similarity"], reverse=True)

    return results[:limit]


def search_documents_by_subject(
    db: Session, subject_id: int, query: str, limit: int = 5
):
    query_embedding = text_to_vector(query)

    documents = db.query(Document).filter(Document.subject_id == subject_id).all()

    results = []

    for document in documents:

        if not document.embedding:
            continue

        document_embedding = json_to_vector(document.embedding)

        score = compare_embeddings(query_embedding, document_embedding)

        results.append(
            {
                "id": document.id,
                "title": document.title,
                "document_type": document.document_type,
                "subject_id": document.subject_id,
                "similarity": float(score),
            }
        )

    results.sort(key=lambda x: x["similarity"], reverse=True)

    return results[:limit]


def retrieve_context(
    db: Session, query: str, subject_id: int | None = None, limit: int = 2
):
    query_embedding = text_to_vector(query)

    chunks_query = db.query(Chunk)

    if subject_id:

        chunks_query = chunks_query.join(Document).filter(
            Document.subject_id == subject_id
        )

    chunks = chunks_query.all()

    results = []

    for chunk in chunks:

        if not chunk.embedding:
            continue

        chunk_embedding = json_to_vector(chunk.embedding)

        score = compare_embeddings(query_embedding, chunk_embedding)

        results.append((score, chunk.content))

    results.sort(key=lambda x: x[0], reverse=True)

    top_chunks = results[:limit]

    context = "\n\n".join(chunk_content for _, chunk_content in top_chunks)

    return context
