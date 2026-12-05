from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity
import json
import numpy as np

model = SentenceTransformer("all-MiniLM-L6-v2")


def create_embedding(text: str):
    embedding = model.encode(text)

    return json.dumps(embedding.tolist())


def text_to_vector(text: str):
    return model.encode(text)


def compare_embeddings(embedding1, embedding2):
    return cosine_similarity([embedding1], [embedding2])[0][0]


def json_to_vector(embedding_json: str):
    return np.array(json.loads(embedding_json))
