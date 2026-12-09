
import os
from pathlib import Path
from pyexpat.errors import messages

from dotenv import load_dotenv
from groq import Groq

from backend.prompts.system_prompts import chatbot_system_prompt


# Load environment variables
BASE_DIR = Path(__file__).resolve().parents[1]
load_dotenv(BASE_DIR / ".env")


# Groq configuration
my_api_key = os.getenv("GROQ_API_KEY")

if not my_api_key:
    raise ValueError("GROQ_API_KEY not found in .env file")

model = "openai/gpt-oss-120b"

client = Groq(
    api_key=my_api_key,
    timeout=120.0,
    max_retries=2
)


# Chat with candidate
def chat_with_candidate(candidate_profile, user_question , chat_history=None):

    chatbot_user_prompt = f"""
    Candidate Profile:
    {candidate_profile.model_dump_json()}

    Visitor's Question:
    {user_question}

    Answer using only the candidate's profile.
    """

    messages = [
        {
            "role": "system",
            "content": chatbot_system_prompt
        },
        {
            "role": "system",
            "content": f"Candidate Profile:\n{candidate_profile.model_dump_json()}"
        }
    ]
    if chat_history:
        for message in chat_history:
            messages.append({
                "role": message["role"],
                "content": message["content"]
            })

    messages.append({
        "role": "user",
        "content": user_question
    })

    response = client.chat.completions.create(
        model=model,
        messages=messages
    )

    return response.choices[0].message.content
