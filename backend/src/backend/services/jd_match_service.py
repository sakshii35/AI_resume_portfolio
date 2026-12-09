
import json

from backend.services.llm_service import client, model
from backend.models.candidate import CandidateProfile
from backend.models.jd_match import JDMatchResult


def match_candidate_with_jd(
    candidate_profile: CandidateProfile,
    job_description: str
) -> JDMatchResult:

    system_prompt = """
    You are an expert technical recruiter and resume evaluator.

    Compare the candidate profile with the provided job description.

    Rules:
    1. Use only information present in the candidate profile.
    2. Identify matched skills and missing required skills.
    3. Identify relevant projects and experience.
    4. Never invent skills, experience, or achievements.
    5. Calculate a realistic match percentage based on the
       alignment between the candidate and job requirements.
    6. Return only valid JSON matching the requested schema.
    7. All list fields must always be JSON arrays, even if
       there is only one item.
    8. Return an empty array if no relevant information exists.

    Required JSON fields:
    match_percentage,
    matched_skills,
    missing_skills,
    relevant_experience,
    relevant_projects,
    strengths,
    improvement_areas,
    overall_summary.
    """

    user_prompt = f"""
    Candidate Profile:
    {candidate_profile.model_dump_json()}

    Job Description:
    {job_description}
    """

    response = client.chat.completions.create(
        model=model,
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt}
        ],
        response_format={"type": "json_object"}
    )

    result = json.loads(response.choices[0].message.content)

    # Normalize fields that must be lists
    list_fields = [
        "matched_skills",
        "missing_skills",
        "relevant_experience",
        "relevant_projects",
        "strengths",
        "improvement_areas"
    ]

    for field in list_fields:
        value = result.get(field, [])

        if isinstance(value, str):
            result[field] = [value]
        elif value is None:
            result[field] = []

    return JDMatchResult.model_validate(result)
