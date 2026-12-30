import logging
from fastapi import HTTPException, status
from app.schemas.chat_schema import ChatRequest, ChatResponse
from app.services.llm_service import generate_chat_reply


def handle_chat(request: ChatRequest) -> ChatResponse:
    cleaned_message = request.message.strip()
    if not cleaned_message:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Message cannot be empty or whitespace only.",
        )
        
    try:
        reply_text = generate_chat_reply(user_message=cleaned_message)
        return ChatResponse(reply=reply_text)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=f"Failed to generate AI response: {str(e)}",
        )

