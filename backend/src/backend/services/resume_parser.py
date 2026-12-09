import json
from io import BytesIO
from pathlib import Path
from pypdf import PdfReader
from docx import Document

from backend.models.candidate import (
    CandidateProfile,
    candidate_profile_schema
)

from backend.services.llm_service import client, model

def read_pdf(file_bytes):
    reader = PdfReader(BytesIO(file_bytes))
    text = ""

    for page in reader.pages:
        text += page.extract_text() or ""

    return text


def read_docx(file_bytes):
    document = Document(BytesIO(file_bytes))
    text = "\n".join(p.text for p in document.paragraphs)

    for table in document.tables:
        for row in table.rows:
            text += "\n" + " ".join(cell.text for cell in row.cells)

    return text

def read_resume(file_bytes, file_extension):
    if file_extension == ".pdf":
        return read_pdf(file_bytes)

    elif file_extension == ".docx":
        return read_docx(file_bytes)

    else:
        raise ValueError("Unsupported resume format")

def parse_resume(resume_text):

    parser_system_prompt = f"""
    You are an expert resume parser assistant.

    Extract information from the resume based on its meaning,
    not only exact section headings.

    Different resumes may use different headings.

    Experience, Professional Experience, Work History,
    Employment and Internships may all contain relevant experience.

    Skills may appear in the skills section, work experience,
    internships or projects.

    Return ONLY valid JSON matching this schema:

    {candidate_profile_schema}

    Important rules:

    1. Do not invent information.
    2. If a value is unavailable, return null.
    3. If a list has no information, return an empty list.
    4. Include internships inside experiences.
    5. Extract skills mentioned across the entire resume.
    """

    parser_user_prompt = f"""
    Parse the following resume:

    {resume_text}
    """

    messages = [
        {"role": "system", "content": parser_system_prompt},
        {"role": "user", "content": parser_user_prompt}
    ]

    response = client.chat.completions.create(
        model=model,
        messages=messages,
        response_format={"type": "json_object"}
    )

    raw_output = response.choices[0].message.content

    data = json.loads(raw_output)

    candidate_profile = CandidateProfile(**data)

    return candidate_profile
