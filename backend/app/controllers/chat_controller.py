import logging
import json
from fastapi import HTTPException, status
from fastapi.responses import StreamingResponse
from app.schemas.chat_schema import ChatRequest, ChatResponse
from app.services.llm_service import generate_chat_reply, stream_chat_reply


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

async def handle_chat_stream(request: ChatRequest) -> StreamingResponse:
    cleanned_message = request.message.strip()
    if not cleanned_message:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Message cannot be empty or whitespace only.",
        )
        
        
    async def event_generator():
        try:
            async for chunk in stream_chat_reply(user_message=cleanned_message):
                # JSON-encode the chunk so newlines inside markdown don't break SSE framing
                payload = json.dumps({"token": chunk})
                yield f"data: {payload}\n\n"
            yield "data: [DONE]\n\n"
        except Exception as e:
            error_payload = json.dumps({"error": str(e)})
            yield f"data: {error_payload}\n\n"
            
    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",  # Prevents Nginx/proxies from buffering the stream
        },
    )
        