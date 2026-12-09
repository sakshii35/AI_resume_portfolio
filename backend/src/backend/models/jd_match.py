from pydantic import BaseModel, Field
from typing import List


class JDMatchResult(BaseModel):
    match_percentage: float = Field(ge=0, le=100)

    matched_skills: List[str] = Field(default_factory=list)
    missing_skills: List[str] = Field(default_factory=list)

    relevant_experience: List[str] = Field(default_factory=list)
    relevant_projects: List[str] = Field(default_factory=list)

    strengths: List[str] = Field(default_factory=list)
    improvement_areas: List[str] = Field(default_factory=list)

    overall_summary: str