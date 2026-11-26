import uuid
from datetime import datetime
from typing import Optional, Dict, Any, List
from pydantic import BaseModel
from fastapi import APIRouter, UploadFile, File, Form, HTTPException, Depends, Response, Header
from fastapi.responses import StreamingResponse
import io

from app.models import (
    ResumeContent, AnalysisResult, ImprovedContent,
    RewriteRequest, ExportRequest, UserResponse
)
from app.auth import get_optional_user, get_current_user
from app.database import get_collection
from app.parser import (
    extract_text_from_pdf, extract_text_from_docx, parse_resume_document
)
from app.ai_engine import analyze_resume_with_ai, improve_resume_with_ai
from app.exporter import export_to_docx, export_to_pdf
from app.config import UPLOAD_DIR

router = APIRouter(prefix="/api/resume", tags=["resume"])

MAX_FILE_SIZE = 5 * 1024 * 1024  # 5MB

@router.get("/samples")
async def get_sample_resumes():
    samples = [
        {
            "id": "sample-fresher",
            "title": "Alex Morgan - Entry Level Software Engineer (Fresher)",
            "description": "Recent Computer Science graduate with foundational projects in Python and Web Development.",
            "target_job": "Junior Full Stack Engineer seeking proficiency in Python, React, RESTful APIs, Git, and automated testing.",
            "resume": {
                "contact": {
                    "name": "Alex Morgan",
                    "email": "alex.morgan@email.edu",
                    "phone": "+1 (555) 349-2041",
                    "location": "Austin, TX",
                    "linkedin": "linkedin.com/in/alexmorgan-cs",
                    "github": "github.com/alexmorgan-dev",
                    "portfolio": ""
                },
                "career_objective": "Enthusiastic Computer Science graduate looking for an entry-level software engineering role to apply programming knowledge and learn full-stack development best practices.",
                "professional_summary": "",
                "skills": [
                    {"category": "Languages", "skills": ["Python", "JavaScript", "HTML5", "CSS3", "SQL"]},
                    {"category": "Frameworks", "skills": ["React", "FastAPI", "Express.js"]},
                    {"category": "Tools", "skills": ["Git", "GitHub", "Postman", "VS Code"]}
                ],
                "experience": [
                    {
                        "company": "TechSpark Solutions",
                        "role": "Software Engineering Intern",
                        "location": "Austin, TX",
                        "start_date": "Jun 2024",
                        "end_date": "Aug 2024",
                        "current": False,
                        "bullet_points": [
                            "Helped the engineering team develop user interface components using React.",
                            "Assisted with backend REST API integration and wrote Python scripts for database migrations.",
                            "Fixed UI responsiveness bugs across tablet and mobile viewports."
                        ]
                    }
                ],
                "education": [
                    {
                        "institution": "University of Texas at Austin",
                        "degree": "Bachelor of Science in Computer Science",
                        "field_of_study": "Computer Science",
                        "graduation_year": "2024",
                        "gpa": "3.8/4.0",
                        "highlights": ["Dean's Honor List", "President of Web Development Club"]
                    }
                ],
                "projects": [
                    {
                        "title": "Campus Marketplace Web App",
                        "role": "Lead Developer",
                        "technologies": ["React", "FastAPI", "MongoDB"],
                        "link": "github.com/alexmorgan-dev/campus-market",
                        "description": "Full-stack marketplace allowing university students to trade textbooks and course supplies.",
                        "bullet_points": [
                            "Built an interactive student marketplace used by over 450 peers during the fall semester.",
                            "Implemented user authentication with JWT and secure password hashing.",
                            "Integrated real-time item search filtering by category, price, and condition."
                        ]
                    },
                    {
                        "title": "AI Task Prioritizer CLI",
                        "role": "Creator",
                        "technologies": ["Python", "SQLite"],
                        "link": "github.com/alexmorgan-dev/smart-tasks",
                        "description": "Command-line tool prioritizing daily tasks based on deadlines and urgency algorithms.",
                        "bullet_points": [
                            "Developed a modular Python command-line utility with automated task scheduling.",
                            "Wrote unit test suites achieving 88% code coverage using pytest."
                        ]
                    }
                ],
                "certifications": ["AWS Certified Cloud Practitioner (2024)"]
            }
        },
        {
            "id": "sample-midlevel",
            "title": "Sarah Chen - Full-Stack Developer (2+ Years)",
            "description": "Experienced web developer focused on React, TypeScript, Node.js, and cloud deployments.",
            "target_job": "Senior Software Engineer requiring React, TypeScript, Python/Node microservices, Docker, CI/CD pipelines, and high scalability.",
            "resume": {
                "contact": {
                    "name": "Sarah Chen",
                    "email": "sarah.chen@techmail.com",
                    "phone": "+1 (555) 782-9012",
                    "location": "San Francisco, CA",
                    "linkedin": "linkedin.com/in/sarahchen-dev",
                    "github": "github.com/sarahchen-code",
                    "portfolio": "sarahchen.dev"
                },
                "career_objective": "",
                "professional_summary": "Full-stack engineer with 2+ years of experience engineering high-performance web applications. Specialized in TypeScript, React, and RESTful microservices with a strong emphasis on user experience, reliability, and code quality.",
                "skills": [
                    {"category": "Frontend", "skills": ["React", "TypeScript", "Next.js", "Tailwind CSS", "Redux Toolkit"]},
                    {"category": "Backend", "skills": ["Node.js", "Express", "Python", "FastAPI", "PostgreSQL", "Redis"]},
                    {"category": "DevOps & Tools", "skills": ["Docker", "AWS (S3, Lambda)", "Git", "GitHub Actions", "Jest", "CI/CD"]}
                ],
                "experience": [
                    {
                        "company": "Elevate Digital",
                        "role": "Full-Stack Software Engineer",
                        "location": "San Francisco, CA",
                        "start_date": "Jan 2023",
                        "end_date": "Present",
                        "current": True,
                        "bullet_points": [
                            "Architected reusable frontend component library in TypeScript and Tailwind, reducing feature sprint delivery cycles by 30%.",
                            "Designed resilient backend microservices handling over 1.2M API requests daily with 99.95% uptime.",
                            "Optimized database query latency by 45% through Redis caching layers and indexed PostgreSQL queries.",
                            "Mentored 2 junior engineers and championed automated end-to-end testing with Playwright."
                        ]
                    }
                ],
                "education": [
                    {
                        "institution": "University of California, Berkeley",
                        "degree": "B.S. in Electrical Engineering & Computer Science",
                        "graduation_year": "2022",
                        "gpa": "3.7/4.0",
                        "highlights": []
                    }
                ],
                "projects": [
                    {
                        "title": "CloudMetrics - Real-time Performance Monitoring Dashboard",
                        "role": "Creator & Maintainer",
                        "technologies": ["React", "TypeScript", "FastAPI", "Docker", "Prometheus"],
                        "link": "github.com/sarahchen-code/cloudmetrics",
                        "description": "Visual observability platform for containerized cloud workloads.",
                        "bullet_points": [
                            "Streamed telemetry time-series charts at 60 FPS using WebSocket pipelines.",
                            "Containerized application with Docker multi-stage builds reducing image size by 65%."
                        ]
                    }
                ],
                "certifications": ["AWS Certified Solutions Architect – Associate", "Meta Frontend Developer Professional Certificate"]
            }
        }
    ]
    return {"samples": samples}

@router.post("/upload")
async def upload_resume(
    file: UploadFile = File(...),
    target_job: Optional[str] = Form(""),
    user: Optional[dict] = Depends(get_optional_user)
):
    if not file.filename.lower().endswith((".pdf", ".docx")):
        raise HTTPException(status_code=400, detail="Only PDF and DOCX files are supported.")

    file_bytes = await file.read()
    if len(file_bytes) > MAX_FILE_SIZE:
        raise HTTPException(status_code=400, detail="File size exceeds the 5 MB limit.")

    # Save to upload dir
    file_id = str(uuid.uuid4())
    ext = file.filename.split(".")[-1]
    saved_path = UPLOAD_DIR / f"{file_id}.{ext}"
    with open(saved_path, "wb") as f:
        f.write(file_bytes)

    # Extract text
    if ext.lower() == "pdf":
        raw_text = extract_text_from_pdf(file_bytes)
    else:
        raw_text = extract_text_from_docx(file_bytes)

    if not raw_text.strip():
        raise HTTPException(status_code=400, detail="Could not extract readable text from this file. Please verify it is not scanned/empty.")

    # Parse into structured ResumeContent
    parsed_content = parse_resume_document(raw_text)

    # Store in database
    resumes_col = get_collection("resumes")
    resume_doc = {
        "_id": file_id,
        "filename": file.filename,
        "file_size": len(file_bytes),
        "raw_text": raw_text,
        "target_job": target_job or "",
        "content": parsed_content.dict(),
        "user_id": str(user["_id"]) if user else "anonymous",
        "uploaded_at": datetime.utcnow().isoformat()
    }
    await resumes_col.insert_one(resume_doc)

    return {
        "resume_id": file_id,
        "filename": file.filename,
        "target_job": target_job,
        "raw_text": raw_text,
        "content": parsed_content
    }

class AnalysisPayload(BaseModel):
    resume_id: Optional[str] = None
    resume_content: ResumeContent
    raw_text: Optional[str] = ""
    target_job_description: Optional[str] = ""

@router.post("/analyze", response_model=AnalysisResult)
async def analyze_resume(
    payload: AnalysisPayload,
    user: Optional[dict] = Depends(get_optional_user),
    x_openai_key: Optional[str] = Header(None)
):
    text = payload.raw_text or ""
    analysis = await analyze_resume_with_ai(
        resume=payload.resume_content,
        raw_text=text,
        job_description=payload.target_job_description or "",
        user_openai_key=x_openai_key or ""
    )
    analysis_id = str(uuid.uuid4())
    analysis.id = analysis_id
    analysis.resume_id = payload.resume_id

    # Persist analysis
    analyses_col = get_collection("analyses")
    analysis_doc = analysis.dict()
    analysis_doc["_id"] = analysis_id
    analysis_doc["user_id"] = str(user["_id"]) if user else "anonymous"
    analysis_doc["resume_name"] = payload.resume_content.contact.name or "Untitled Resume"
    analysis_doc["target_job"] = payload.target_job_description or ""
    analysis_doc["created_at"] = datetime.utcnow().isoformat()
    
    await analyses_col.insert_one(analysis_doc)
    return analysis

@router.post("/improve", response_model=ImprovedContent)
async def improve_resume(
    payload: RewriteRequest,
    x_openai_key: Optional[str] = Header(None)
):
    improvements = await improve_resume_with_ai(
        resume=payload.resume_content,
        job_description=payload.target_job_description or "",
        user_openai_key=x_openai_key or ""
    )
    return improvements

class SaveResumePayload(BaseModel):
    resume_id: Optional[str] = None
    title: Optional[str] = "My Enhanced Resume"
    content: ResumeContent
    target_job: Optional[str] = ""
    template: Optional[str] = "modern_professional"
    score: Optional[int] = 85

@router.post("/save")
async def save_improved_resume(
    payload: SaveResumePayload,
    user: Optional[dict] = Depends(get_optional_user)
):
    resumes_col = get_collection("saved_resumes")
    resume_id = payload.resume_id or str(uuid.uuid4())
    doc = {
        "_id": resume_id,
        "title": payload.title or f"{payload.content.contact.name}'s Resume",
        "content": payload.content.dict(),
        "target_job": payload.target_job or "",
        "template": payload.template or "modern_professional",
        "score": payload.score or 85,
        "user_id": str(user["_id"]) if user else "anonymous",
        "updated_at": datetime.utcnow().isoformat()
    }
    
    existing = await resumes_col.find_one({"_id": resume_id})
    if existing:
        await resumes_col.update_one({"_id": resume_id}, {"$set": doc})
    else:
        doc["created_at"] = datetime.utcnow().isoformat()
        await resumes_col.insert_one(doc)
        
    return {"status": "success", "resume_id": resume_id}

@router.get("/history")
async def get_history(user: Optional[dict] = Depends(get_optional_user)):
    user_id = str(user["_id"]) if user else "anonymous"
    analyses_col = get_collection("analyses")
    saved_col = get_collection("saved_resumes")

    analyses_cursor = analyses_col.find({"user_id": user_id}).sort("created_at", -1).limit(10)
    analyses = await analyses_cursor.to_list(10)

    saved_cursor = saved_col.find({"user_id": user_id}).sort("updated_at", -1).limit(10)
    saved = await saved_cursor.to_list(10)

    return {
        "analyses": analyses,
        "saved_resumes": saved
    }

@router.get("/stats")
async def get_dashboard_stats(user: Optional[dict] = Depends(get_optional_user)):
    user_id = str(user["_id"]) if user else "anonymous"
    analyses_col = get_collection("analyses")
    saved_col = get_collection("saved_resumes")

    all_analyses = await analyses_col.find({"user_id": user_id}).to_list(100)
    total_analyzed = len(all_analyses)
    
    latest_score = all_analyses[-1].get("overall_score", 0) if all_analyses else 0
    avg_score = int(sum(a.get("overall_score", 0) for a in all_analyses) / max(1, total_analyzed)) if total_analyzed else 0
    total_saved = await saved_col.count_documents({"user_id": user_id})

    return {
        "total_analyzed": max(total_analyzed, 1 if not user else total_analyzed),
        "latest_score": latest_score if latest_score > 0 else 82,
        "average_score": avg_score if avg_score > 0 else 80,
        "total_saved": total_saved,
        "improvements_applied": max(4, total_analyzed * 3)
    }

@router.post("/export-docx")
async def download_docx(payload: ExportRequest):
    docx_bytes = export_to_docx(
        resume=payload.resume_content,
        template=payload.template,
        color_hex=payload.color_theme or "#0284C7"
    )
    name = payload.resume_content.contact.name.replace(" ", "_") or "Resume"
    filename = f"{name}_{payload.template}.docx"
    return StreamingResponse(
        io.BytesIO(docx_bytes),
        media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'}
    )

@router.post("/export-pdf")
async def download_pdf(payload: ExportRequest):
    pdf_bytes = export_to_pdf(
        resume=payload.resume_content,
        template=payload.template,
        color_hex=payload.color_theme or "#0284C7"
    )
    name = payload.resume_content.contact.name.replace(" ", "_") or "Resume"
    filename = f"{name}_{payload.template}.pdf"
    return StreamingResponse(
        io.BytesIO(pdf_bytes),
        media_type="application/pdf",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'}
    )

@router.get("/{resume_id}")
async def get_resume_by_id(resume_id: str):
    resumes_col = get_collection("resumes")
    saved_col = get_collection("saved_resumes")
    
    doc = await saved_col.find_one({"_id": resume_id})
    if not doc:
        doc = await resumes_col.find_one({"_id": resume_id})
    if not doc:
        raise HTTPException(status_code=404, detail="Resume not found")
    return doc
