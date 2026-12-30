# App initialization, CORS, mounts routers
import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.routes.chat_routes import router as chat_router


logger = logging.getLogger(__name__)

app = FastAPI(
    title=settings.APP_NAME, 
    description="Production-ready multi-tenant AI SaaS chatbot API",
    version="1.0.0"
)

# Allow your React + Vite frontend to call this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register API routers
app.include_router(chat_router)

@app.get("/health", tags=["Health"])
def health_check():
    return {"status": "ok", "app": settings.APP_NAME}
