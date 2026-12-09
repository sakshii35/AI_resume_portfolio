
from pydantic import BaseModel, Field

class Education(BaseModel):
    degree : str  | None = None
    university : str | None = None
    specialization : str | None = None
    graduation_year : int | None = None
    cgpa : float |  None = Field(default=None, ge=0, le=10)

class Project(BaseModel):
    name : str | None = None
    description : str | None = None
    technologies_used : list[str] = Field(default_factory=list)
    role : str | None = None
    duration : str | None = None
    link :str | None = None

class Experience(BaseModel):
    company_name : str | None = None
    role : str | None = None
    duration : str | None = None
    responsibilities : list[str] = Field(default_factory=list)
    technologies : list[str] = Field(default_factory=list)

class Achievement(BaseModel):
    title : str | None = None
    description : str | None = None
    date : str | None = None
    year : int | None = None

class Certification(BaseModel):
    name : str | None = None
    issuing_organization : str | None = None
    issue_date : str | None = None
    expiration_date : str | None = None
    credential_id : str | None = None
    credential_url : str | None = None

class Contact(BaseModel):
    phone_number : str | None = None
    email : str | None = None
    location : str | None = None

class SocialLinks(BaseModel):
    linkedin : str | None = None
    github : str | None = None
    twitter : str | None = None
    portfolio : str | None = None
    leetcode: str | None = None
    
class CandidateProfile(BaseModel):
    name : str | None = None
    title : str | None = None
    summary : str | None = None
    skills: list[str] = Field(default_factory=list)
    education: list[Education] = Field(default_factory=list)
    experience : list[Experience] = Field(default_factory=list)
    projects : list[Project] = Field(default_factory=list)
    achievements : list[Achievement] = Field(default_factory=list)
    certifications : list[Certification] = Field(default_factory=list)
    contact_info : Contact | None = None
    social_links : SocialLinks = Field(default_factory=SocialLinks)

candidate_profile_schema = CandidateProfile.model_json_schema()