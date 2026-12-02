# EduGuide

<img src="docs/brand.webp" alt="EduGuide logo" width="230">

EduGuide is a study assistant prototype with conversations organized by subject and an integrated document library. The interface shows chat, document upload, and in-app previews. Its planned retrieval-augmented generation pipeline uses course documents as context for a locally hosted model.

## Prototype screens

Select an image to open the full screenshot.

| Assistant workspace | Chat and document library |
| :---: | :---: |
| [![Assistant workspace](docs/screenshots/workspace.webp)](docs/screenshots/workspace.webp) | [![Chat and document library](docs/screenshots/chat.webp)](docs/screenshots/chat.webp) |

| Document upload | Document preview |
| :---: | :---: |
| [![Document upload](docs/screenshots/upload.webp)](docs/screenshots/upload.webp) | [![Document preview](docs/screenshots/document.webp)](docs/screenshots/document.webp) |

## Architecture

[![EduGuide system architecture](docs/architecture.webp)](docs/architecture.webp)

The design uses React and Vite for the interface, FastAPI for the API, and SQLite for application data. The planned PDF pipeline extracts text, builds embeddings, retrieves passages for a question, and passes that context to Qwen3:8B through Ollama.

This repository contains the prototype documentation and screenshots.

[Portfolio](https://mattoussii.github.io/#projects)
