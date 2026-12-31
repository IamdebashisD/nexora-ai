# Calls Gemini & handles streaming
import asyncio
import re
from collections.abc import AsyncGenerator
from google import genai
from google.genai import types
from app.core.config import settings


# Initialize the official Gemini client with your API key from config.py
client = genai.Client(api_key=settings.GEMINI_API_KEY)

DEFAULT_MODEL = "gemini-3.5-flash-lite"

def generate_chat_reply(
    user_message: str, 
    system_prompt: str = "You are Nexora AI, a helpful and concise assistant.",
) -> str:
    """
    Sends a user message and system instructions to Gemini and returns the text reply.
    """
    response = client.models.generate_content(
        model=DEFAULT_MODEL,
        contents=user_message,
        config=types.GenerateContentConfig(
            system_instruction=system_prompt,
            temperature=0.7,
        ),
    )
    
    return response.text or ""

async def stream_chat_reply(
    user_message: str,
    system_prompt: str = "You are Nexora AI, a helpful and concise assistant.",
) -> AsyncGenerator[str, None]:
    """
    Streams response chunks from Gemini one piece at a time as they are generated.
    """
    response_stream = await client.aio.models.generate_content_stream(
        model=DEFAULT_MODEL,
        contents=user_message,
        config=types.GenerateContentConfig(
            system_instruction=system_prompt,
            temperature=0.7,
        ),
    )
    
    async for chunk in response_stream:
        if chunk.text:
            words = re.findall(r"\S+\s*", chunk.text)
            for word in words:
                yield word
                await asyncio.sleep(0.025) 
    