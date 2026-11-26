from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field
from datetime import datetime

# --- Auth Models ---
class UserRegister(BaseModel):
    name: str
    email: str
    password: str

class UserLogin(BaseModel):
    email: str
    password: str

class UserResponse(BaseModel):
    id: str
    name: str
    email: str
    created_at: Optional[str] = None

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

# --- Resume Structure Models ---
class ContactInfo(BaseModel):
    name: str = ""
    email: str = ""
    phone: str = ""
    location: str = ""
    linkedin: str = ""
    github: str = ""
    portfolio: str = ""

class ExperienceItem(BaseModel):
    id: Optional[str] = None
    company: str = ""
    role: str = ""
    location: str = ""
    start_date: str = ""
    end_date: str = ""
    current: bool = False
    bullet_points: List[str] = Field(default_factory=list)

class EducationItem(BaseModel):
    id: Optional[str] = None
    institution: str = ""
    degree: str = ""
    field_of_study: str = ""
    graduation_year: str = ""
    gpa: str = ""
    highlights: List[str] = Field(default_factory=list)

class ProjectItem(BaseModel):
    id: Optional[str] = None
    title: str = ""
    role: str = ""
    technologies: List[str] = Field(default_factory=list)
    link: str = ""
    description: str = ""
    bullet_points: List[str] = Field(default_factory=list)

class SkillCategory(BaseModel):
    category: str
    skills: List[str] = Field(default_factory=list)

class ResumeContent(BaseModel):
    contact: ContactInfo = Field(default_factory=ContactInfo)
    career_objective: str = ""
    professional_summary: str = ""
    skills: List[SkillCategory] = Field(default_factory=list)
    experience: List[ExperienceItem] = Field(default_factory=list)
    education: List[EducationItem] = Field(default_factory=list)
    projects: List[ProjectItem] = Field(default_factory=list)
    certifications: List[str] = Field(default_factory=list)

# --- Analysis & AI Models ---
class GrammarIssue(BaseModel):
    type: str  # 'grammar', 'spelling', 'clarity', 'punctuation'
    context: str
    suggestion: str
    explanation: str

class KeywordMatch(BaseModel):
    matched: List[str] = Field(default_factory=list)
    missing: List[str] = Field(default_factory=list)
    match_percentage: int = 0
    top_recommended_keywords: List[str] = Field(default_factory=list)

class CategoryScore(BaseModel):
    score: int
    feedback: str
    strengths: List[str] = Field(default_factory=list)
    improvements: List[str] = Field(default_factory=list)

class AnalysisResult(BaseModel):
    id: Optional[str] = None
    resume_id: Optional[str] = None
    overall_score: int
    score_label: str  # "Needs Polish", "Good", "Strong", "Exceptional"
    summary_evaluation: CategoryScore
    technical_skills_analysis: CategoryScore
    soft_skills_analysis: CategoryScore
    grammar_spelling_analysis: CategoryScore
    education_projects_analysis: CategoryScore
    weaknesses_and_missing: List[str]
    suggestions_for_improvement: List[str]
    keyword_match: KeywordMatch
    disclaimer: str = "This score is an AI-generated estimate based on best industry practices, not an official ATS score."
    created_at: str = Field(default_factory=lambda: datetime.utcnow().isoformat())

# --- Improvement Models ---
class ImprovedContent(BaseModel):
    rewritten_objective: str
    rewritten_summary: str
    improved_skills: List[SkillCategory]
    rewritten_projects: List[ProjectItem]
    rewritten_experience: List[ExperienceItem]
    suggested_action_verbs: List[str]
    grammar_improvements_summary: str
    job_tailored_highlights: List[str]

class RewriteRequest(BaseModel):
    resume_content: ResumeContent
    target_job_description: Optional[str] = ""
    focus_areas: Optional[List[str]] = Field(default_factory=list)

# --- Export & Template Models ---
class ExportRequest(BaseModel):
    template: str = "modern_professional"  # modern_professional, minimal_clean, corporate_executive
    resume_content: ResumeContent
    color_theme: Optional[str] = "#0284C7"
