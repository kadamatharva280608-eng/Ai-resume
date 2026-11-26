import re
import io
from typing import Tuple, List, Dict, Any
from pypdf import PdfReader
from docx import Document
from app.models import (
    ResumeContent, ContactInfo, ExperienceItem, 
    EducationItem, ProjectItem, SkillCategory
)

def extract_text_from_pdf(file_bytes: bytes) -> str:
    text = ""
    try:
        reader = PdfReader(io.BytesIO(file_bytes))
        for page in reader.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"
    except Exception as e:
        print(f"Error extracting PDF: {e}")
    return text.strip()

def extract_text_from_docx(file_bytes: bytes) -> str:
    text = ""
    try:
        doc = Document(io.BytesIO(file_bytes))
        for paragraph in doc.paragraphs:
            if paragraph.text:
                text += paragraph.text + "\n"
        for table in doc.tables:
            for row in table.rows:
                row_text = " | ".join([cell.text.strip() for cell in row.cells if cell.text.strip()])
                if row_text:
                    text += row_text + "\n"
    except Exception as e:
        print(f"Error extracting DOCX: {e}")
    return text.strip()

def extract_contact_info(text: str) -> ContactInfo:
    contact = ContactInfo()
    lines = [line.strip() for line in text.split("\n") if line.strip()]
    
    # Try finding name from first non-empty lines
    for line in lines[:4]:
        # Exclude headers like 'RESUME', 'CURRICULUM VITAE'
        if not re.search(r'(resume|curriculum vitae|cv|page|phone|email)', line, re.I):
            if len(line.split()) <= 4 and re.match(r'^[A-Z][A-Za-z\.\s\'-]+$', line):
                contact.name = line
                break
    if not contact.name and lines:
        contact.name = lines[0][:40]

    # Email
    email_match = re.search(r'[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+', text)
    if email_match:
        contact.email = email_match.group(0)

    # Phone
    phone_match = re.search(r'(\+?\d{1,3}[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}', text)
    if phone_match:
        contact.phone = phone_match.group(0).strip()

    # LinkedIn
    linkedin_match = re.search(r'(https?://)?(www\.)?linkedin\.com/in/[a-zA-Z0-9_-]+', text, re.I)
    if linkedin_match:
        contact.linkedin = linkedin_match.group(0)

    # GitHub
    github_match = re.search(r'(https?://)?(www\.)?github\.com/[a-zA-Z0-9_-]+', text, re.I)
    if github_match:
        contact.github = github_match.group(0)

    # Location (City, State / Country)
    location_match = re.search(r'([A-Z][a-zA-Z\s]+,\s*[A-Z]{2,}|[A-Z][a-zA-Z\s]+,\s*[A-Z][a-zA-Z]+)', text)
    if location_match and not any(kw in location_match.group(0).lower() for kw in ['resume', 'experience', 'education']):
        contact.location = location_match.group(0).strip()

    return contact

SECTION_KEYWORDS = {
    'summary': ['professional summary', 'summary', 'about me', 'profile', 'career profile', 'career objective', 'objective'],
    'experience': ['experience', 'work experience', 'employment history', 'professional experience', 'internships'],
    'education': ['education', 'academic background', 'educational qualification', 'academics'],
    'skills': ['skills', 'technical skills', 'skills & abilities', 'core competencies', 'technologies', 'proficiencies'],
    'projects': ['projects', 'academic projects', 'personal projects', 'key projects', 'featured work'],
    'certifications': ['certifications', 'certificates', 'licenses', 'courses']
}

def split_into_sections(text: str) -> Dict[str, str]:
    sections: Dict[str, List[str]] = {
        'header': [],
        'summary': [],
        'experience': [],
        'education': [],
        'skills': [],
        'projects': [],
        'certifications': [],
        'other': []
    }
    
    current_section = 'header'
    lines = text.split("\n")
    
    for line in lines:
        clean = line.strip()
        if not clean:
            continue
            
        header_candidate = clean.lower().rstrip(":")
        matched = False
        
        # Check if line looks like a header (short, matches section keywords)
        if len(clean.split()) <= 4:
            for sec, keywords in SECTION_KEYWORDS.items():
                if header_candidate in keywords or any(kw == header_candidate for kw in keywords):
                    current_section = sec
                    matched = True
                    break
        
        if not matched:
            sections[current_section].append(clean)
            
    return {k: "\n".join(v).strip() for k, v in sections.items()}

def parse_skills_section(text: str) -> List[SkillCategory]:
    if not text:
        return [
            SkillCategory(category="Languages & Frameworks", skills=["Python", "JavaScript", "React"]),
            SkillCategory(category="Tools & Technologies", skills=["Git", "Docker", "REST APIs"])
        ]
        
    categories = []
    lines = text.split("\n")
    current_cat = "Technical Skills"
    current_skills: List[str] = []
    
    for line in lines:
        if ":" in line:
            parts = line.split(":", 1)
            cat_name = parts[0].strip("•-* ").strip()
            skills_raw = parts[1].strip()
            skills_list = [s.strip("•-* ") for s in re.split(r'[,|•/]', skills_raw) if s.strip()]
            if skills_list:
                categories.append(SkillCategory(category=cat_name, skills=skills_list))
        else:
            items = [s.strip("•-* ") for s in re.split(r'[,|•/]', line) if s.strip()]
            if items:
                current_skills.extend(items)
                
    if current_skills:
        categories.append(SkillCategory(category=current_cat, skills=list(dict.fromkeys(current_skills))))
        
    return categories if categories else [
        SkillCategory(category="Core Skills", skills=["Problem Solving", "Team Collaboration"])
    ]

def parse_experience_section(text: str) -> List[ExperienceItem]:
    items: List[ExperienceItem] = []
    if not text:
        return items
        
    lines = text.split("\n")
    current_exp: Optional[ExperienceItem] = None
    
    date_pattern = r'((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+\d{4}|\d{4})\s*[-–—to]+\s*(Present|Current|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+\d{4}|\d{4})'
    
    for line in lines:
        clean = line.strip()
        if not clean:
            continue
            
        date_match = re.search(date_pattern, clean, re.I)
        # If line has date or looks like a title/company separator
        is_heading = bool(date_match) or ("|" in clean) or (" - " in clean and len(clean.split()) < 8)
        
        if is_heading:
            if current_exp:
                items.append(current_exp)
            
            start_date, end_date = "", ""
            if date_match:
                start_date = date_match.group(1)
                end_date = date_match.group(2)
                clean_no_date = clean[:date_match.start()] + clean[date_match.end():]
            else:
                clean_no_date = clean

            parts = [p.strip() for p in re.split(r'\|| - |–', clean_no_date) if p.strip()]
            role = parts[0] if len(parts) > 0 else "Role"
            company = parts[1] if len(parts) > 1 else ""
            
            current_exp = ExperienceItem(
                role=role,
                company=company,
                start_date=start_date,
                end_date=end_date,
                current="present" in end_date.lower() or "current" in end_date.lower(),
                bullet_points=[]
            )
        else:
            if current_exp:
                bullet = clean.lstrip("•-* \t")
                if bullet:
                    current_exp.bullet_points.append(bullet)
            else:
                current_exp = ExperienceItem(
                    role="Professional Experience",
                    company="",
                    bullet_points=[clean.lstrip("•-* \t")]
                )
                
    if current_exp:
        items.append(current_exp)
        
    return items

def parse_education_section(text: str) -> List[EducationItem]:
    items: List[EducationItem] = []
    if not text:
        return items
        
    lines = text.split("\n")
    current_edu: Optional[EducationItem] = None
    
    degree_keywords = ['bachelor', 'master', 'phd', 'b.s.', 'b.tech', 'm.s.', 'm.tech', 'associate', 'degree', 'diploma']
    year_pattern = r'\b(19\d{2}|20\d{2})\b'
    
    for line in lines:
        clean = line.strip()
        if not clean:
            continue
            
        years = re.findall(year_pattern, clean)
        grad_year = years[-1] if years else ""
        has_degree = any(deg in clean.lower() for deg in degree_keywords)
        
        if has_degree or years or not current_edu:
            if current_edu:
                items.append(current_edu)
                
            parts = [p.strip() for p in re.split(r'\|| - |–|,', clean) if p.strip()]
            institution = parts[0] if parts else clean
            degree = parts[1] if len(parts) > 1 else "Bachelor of Science"
            
            # Check for GPA
            gpa_match = re.search(r'(gpa|cgpa)[:\s]*([0-9\.]+)(/[0-9\.]+)?', clean, re.I)
            gpa = f"{gpa_match.group(2)}{gpa_match.group(3) or ''}" if gpa_match else ""
            
            current_edu = EducationItem(
                institution=institution,
                degree=degree,
                graduation_year=grad_year,
                gpa=gpa,
                highlights=[]
            )
        else:
            if current_edu:
                current_edu.highlights.append(clean.lstrip("•-* \t"))
                
    if current_edu:
        items.append(current_edu)
        
    return items

def parse_projects_section(text: str) -> List[ProjectItem]:
    items: List[ProjectItem] = []
    if not text:
        return items
        
    lines = text.split("\n")
    current_proj: Optional[ProjectItem] = None
    
    for line in lines:
        clean = line.strip()
        if not clean:
            continue
            
        is_bullet = clean.startswith(("•", "-", "*")) or (current_proj and len(clean.split()) > 10)
        
        if not is_bullet and (":" in clean or "|" in clean or len(clean.split()) <= 7):
            if current_proj:
                items.append(current_proj)
                
            parts = [p.strip() for p in re.split(r'\||:| - ', clean) if p.strip()]
            title = parts[0]
            techs = []
            if len(parts) > 1:
                techs = [t.strip() for t in re.split(r'[,/]', parts[1]) if t.strip()]
                
            current_proj = ProjectItem(
                title=title,
                technologies=techs,
                bullet_points=[]
            )
        else:
            if current_proj:
                current_proj.bullet_points.append(clean.lstrip("•-* \t"))
            else:
                current_proj = ProjectItem(
                    title="Key Project",
                    bullet_points=[clean.lstrip("•-* \t")]
                )
                
    if current_proj:
        items.append(current_proj)
        
    return items

def parse_resume_document(text: str) -> ResumeContent:
    contact = extract_contact_info(text)
    sections = split_into_sections(text)
    
    summary = sections.get('summary', '')
    objective = ""
    if "objective" in summary.lower():
        objective = summary
        summary = ""
        
    skills = parse_skills_section(sections.get('skills', ''))
    experience = parse_experience_section(sections.get('experience', ''))
    education = parse_education_section(sections.get('education', ''))
    projects = parse_projects_section(sections.get('projects', ''))
    
    cert_text = sections.get('certifications', '')
    certifications = [c.strip("•-* ") for c in cert_text.split("\n") if c.strip()]
    
    return ResumeContent(
        contact=contact,
        career_objective=objective,
        professional_summary=summary,
        skills=skills,
        experience=experience,
        education=education,
        projects=projects,
        certifications=certifications
    )
