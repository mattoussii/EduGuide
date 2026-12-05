from sqlalchemy.orm import Session
import time

from app.services.search_service import retrieve_context

from app.services.ollama_service import generate_answer


def answer_question(db, question, subject_id=None):
    start = time.time()

    context = retrieve_context(db=db, query=question, subject_id=subject_id)

    print(f"Context retrieval: {time.time() - start:.2f}s")

    llm_start = time.time()

    answer = generate_answer(question=question, context=context)

    print(f"LLM generation: {time.time() - llm_start:.2f}s")

    return answer
