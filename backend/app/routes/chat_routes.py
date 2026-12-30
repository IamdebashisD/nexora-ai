from fastapi import APIRouter
from app.schemas.chat_schema import ChatRequest, ChatResponse
from app.controllers.chat_controller import handle_chat


router = APIRouter(prefix="/api/chat", tags=["AI Chats"])

@router.post("/", response_model=ChatResponse)
def chat_endpoint(request: ChatRequest):
    return handle_chat(request=request)