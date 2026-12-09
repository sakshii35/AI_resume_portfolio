
from fastapi import FastAPI, UploadFile, File, HTTPException, Form
from pathlib import Path
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from backend.services.llm_service import chat_with_candidate
from backend.models.jd_match import JDMatchResult
from backend.services.candidate_store import (
    save_candidate,
    get_candidate,
    update_candidate
)
from backend.services.jd_match_service import match_candidate_with_jd
from backend.database import check_database_connection
from backend.services.conversation_service import (
    save_message,
    get_conversation
)
from backend.services.resume_parser import read_resume, parse_resume


class ChatRequest(BaseModel):
    candidate_id: str
    question: str = Field(min_length=1)


class JDMatchRequest(BaseModel):
    candidate_id: str
    job_description: str = Field(min_length=1)


app = FastAPI(
    title="AI Resume Portfolio API",
    description="An AI-powered candidate portfolio chatbot",
    version="1.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://ai-resume-portfolio-navy.vercel.app"
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


MAX_FILE_SIZE = 5 * 1024 * 1024


# Database connection test endpoint
@app.get("/test-db")
def test_database():
    if check_database_connection():
        return {"message": "MongoDB Connected Successfully!"}

    raise HTTPException(
        status_code=500,
        detail="MongoDB connection failed"
    )


# JD matching endpoint
@app.post("/match-jd", response_model=JDMatchResult)
def match_jd(request: JDMatchRequest):
    try:
        candidate_profile = get_candidate(request.candidate_id)

        if candidate_profile is None:
            raise HTTPException(
                status_code=404,
                detail="Candidate not found"
            )

        result = match_candidate_with_jd(
            candidate_profile,
            request.job_description
        )

        return result

    except HTTPException:
        raise

    except Exception as e:
        print("JD matching error:", str(e))
        raise HTTPException(
            status_code=500,
            detail="Unable to match candidate with job description"
        )


# Chat endpoint
@app.post("/chat")
def chat(request: ChatRequest):
    try:
        candidate_profile = get_candidate(request.candidate_id)

        if candidate_profile is None:
            raise HTTPException(
                status_code=404,
                detail="Candidate not found"
            )

        conversation = get_conversation(request.candidate_id)

        chat_history = conversation.get("messages", []) if conversation else []

        answer = chat_with_candidate(
            candidate_profile,
            request.question,
            chat_history
        )

        save_message(
            request.candidate_id,
            "user",
            request.question
        )

        save_message(
            request.candidate_id,
            "assistant",
            answer
        )

        return {
            "candidate_id": request.candidate_id,
            "question": request.question,
            "answer": answer
        }

    except HTTPException:
        raise

    except Exception as e:
        print("Chat error:", str(e))
        raise HTTPException(
            status_code=500,
            detail="Unable to generate response"
        )


# Candidate profile retrieval endpoint
@app.get("/candidate/{candidate_id}")
def fetch_candidate(candidate_id: str):
    candidate = get_candidate(candidate_id)

    if candidate is None:
        raise HTTPException(
            status_code=404,
            detail="Candidate not found"
        )

    return {
        "candidate_id": candidate_id,
        "candidate_profile": candidate.model_dump()
    }


# Conversation retrieval endpoint
@app.get("/conversation/{candidate_id}")
def read_conversation(candidate_id: str):
    candidate_profile = get_candidate(candidate_id)

    if candidate_profile is None:
        raise HTTPException(
            status_code=404,
            detail="Candidate not found"
        )

    conversation = get_conversation(candidate_id)

    if conversation is None:
        return {
            "candidate_id": candidate_id,
            "messages": []
        }

    return conversation


# Home endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to AI Resume Portfolio API",
        "status": "Backend is running successfully"
    }


# Health endpoint
@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }


# Resume upload and update endpoint
@app.post("/upload-resume")
async def upload_resume(
    file: UploadFile = File(...),
    candidate_id: str | None = Form(default=None)
):

    # Step 1: Validate file extension
    file_extension = Path(file.filename or "").suffix.lower()

    if file_extension not in [".pdf", ".docx"]:
        raise HTTPException(
            status_code=400,
            detail="Only PDF and DOCX files are allowed"
        )

    # Step 2: Read uploaded file
    file_bytes = await file.read(MAX_FILE_SIZE + 1)

    # Step 3: Validate file size
    if not file_bytes:
        raise HTTPException(
            status_code=400,
            detail="Uploaded file is empty"
        )

    if len(file_bytes) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="File size must not exceed 5 MB"
        )

    # Step 4: Extract resume text
    try:
        resume_text = read_resume(
            file_bytes,
            file_extension
        )

        if not resume_text or not resume_text.strip():
            raise HTTPException(
                status_code=400,
                detail="No readable text found in resume"
            )

        # Step 5: Generate candidate profile using Groq
        candidate_profile = parse_resume(resume_text)
        updated = False
        # Step 6: Create or update candidate profile
        if candidate_id:
            updated = update_candidate(
                candidate_id,
                candidate_profile
            )

            if not updated:
                raise HTTPException(
                    status_code=404,
                    detail="Candidate not found for update"
                )

        else:
            candidate_id = save_candidate(candidate_profile)

        # Step 7: Return updated candidate profile
        return {
            "message": (
                "Resume updated successfully"
                if candidate_id and updated
                else "Resume parsed successfully"
            ),
            "candidate_id": candidate_id,
            "filename": file.filename,
            "candidate_profile": candidate_profile.model_dump()
        }

    except HTTPException:
        raise

    except Exception as e:
        print("Resume processing error:", str(e))

        raise HTTPException(
            status_code=500,
            detail="Unable to process resume. Please try again."
        )
