# Calls Gemini & handles streaming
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
