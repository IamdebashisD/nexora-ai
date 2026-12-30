```bash
backend/
├── app/
│   ├── core/            # config.py, database.py (PostgreSQL + pgvector)
│   ├── models/          # SQLAlchemy ORM models (Chatbot, DocumentChunk, Message)
│   ├── schemas/         # Pydantic request/response schemas
│   ├── routes/          # FastAPI APIRouters (/chat, /documents, /bots)
│   ├── controllers/     # Request validation, DB coordination, error handling
│   ├── services/        # Business & AI logic:
│   │   ├── llm_service.py   # Calls Gemini & handles streaming
│   │   └── rag_service.py   # Chunking, embeddings, pgvector similarity search
│   └── main.py          # App initialization, CORS, mounts routers
├── requirements.txt
└── .env