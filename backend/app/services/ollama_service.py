try:
    import requests
except Exception:
    import urllib.request
    import json as _json

    class _Response:
        def __init__(self, body):
            self._body = body

        def json(self):
            return _json.loads(self._body.decode("utf-8"))

    class _RequestsFallback:

        @staticmethod
        def post(url, json=None, **kwargs):
            data = _json.dumps(json).encode("utf-8")

            req = urllib.request.Request(
                url, data=data, headers={"Content-Type": "application/json"}
            )

            with urllib.request.urlopen(req) as response:
                return _Response(response.read())

    requests = _RequestsFallback()


OLLAMA_URL = "http://localhost:11434/api/generate"


def generate_answer(question: str, context: str):
    prompt = f"""
    You are an academic assistant.

    Answer ONLY from the provided context.

    If the answer is partially present in the context,
    provide the best answer possible using the available information.

    Do not say:
    "The context does not provide a complete definition"

    Do not mention the context.

    Maximum 4 sentences.

    Context:
    {context}

    Question:
    {question}

    Answer:
    """

    response = requests.post(
        OLLAMA_URL,
        json={
            "model": "qwen3:8b",
            "prompt": prompt,
            "stream": False,
            "think": False,
            "options": {"temperature": 0.1, "num_predict": 120},
        },
    )

    result = response.json()

    print("\nRESPONSE KEYS:")
    print(result.keys())

    print("\nRESPONSE FIELD:")
    print(repr(result.get("response")))
    print("\nFULL RESPONSE:")
    print(result)

    return result.get("response", "").strip()
