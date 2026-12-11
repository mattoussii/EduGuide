# EduGuide

<img src="docs/logo.png" alt="EduGuide logo" width="230">

EduGuide is a study assistant that runs locally with conversations organized by subject and an integrated document library. The interface shows chat, document upload, and in-app previews. The source retrieves relevant course-document chunks with sentence-transformer embeddings and uses Ollama to generate answers.

## Application screenshots

Select an image to open the full screenshot.

| Assistant workspace | Chat and document library |
| :---: | :---: |
| [![Assistant workspace](docs/screenshots/workspace.webp)](docs/screenshots/workspace.webp) | [![Chat and document library](docs/screenshots/chat.webp)](docs/screenshots/chat.webp) |

| Document upload | Document preview |
| :---: | :---: |
| [![Document upload](docs/screenshots/upload.webp)](docs/screenshots/upload.webp) | [![Document preview](docs/screenshots/document.webp)](docs/screenshots/document.webp) |

## Architecture

[![EduGuide system architecture](docs/architecture.webp)](docs/architecture.webp)

The design uses React and Vite for the interface, FastAPI for the API, and SQLite for application data. The backend extracts text from PDF, DOCX and PPTX files, stores chunks and embeddings in SQLite, ranks chunks using cosine similarity, and sends the retrieved context to Qwen3:8B through Ollama.

## Run locally

Use Python 3.11, Node.js 24, and Ollama. The first backend startup needs access to download the `all-MiniLM-L6-v2` embedding model if it is not cached. Keep the app on localhost because it has no user authentication.

1. Start Ollama and download the generation model.

   ```sh
   ollama pull qwen3:8b
   ```

2. From `backend/`, install Python dependencies, create a fresh SQLite database, and start FastAPI.

   ```sh
   python -m venv .venv
   # Windows PowerShell: .venv\Scripts\Activate.ps1
   # macOS/Linux: source .venv/bin/activate
   python -m pip install -r requirements.txt
   python -m app.database.init_db
   python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
   ```

3. From `frontend/`, start Vite and open `http://localhost:5173`.

   ```sh
   npm ci
   npm run dev -- --port 5173
   ```

Create a subject, upload a document you have permission to use, and ask a question in a chat. Local uploads and the SQLite database are generated on your machine.

[Portfolio](https://aymen-mattoussi-portfolio.pages.dev/#projects)
