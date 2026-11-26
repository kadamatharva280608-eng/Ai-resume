export interface ContactInfo {
  name: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  portfolio: string;
}

export interface ExperienceItem {
  id?: string;
  company: string;
  role: string;
  location: string;
  start_date: string;
  end_date: string;
  current: boolean;
  bullet_points: string[];
}

export interface EducationItem {
  id?: string;
  institution: string;
  degree: string;
  field_of_study: string;
  graduation_year: string;
  gpa: string;
  highlights: string[];
}

export interface ProjectItem {
  id?: string;
  title: string;
  role: string;
  technologies: string[];
  link: string;
  description: string;
  bullet_points: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ResumeContent {
  contact: ContactInfo;
  career_objective: string;
  professional_summary: string;
  skills: SkillCategory[];
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];
  certifications: string[];
}

export interface CategoryScore {
  score: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
}

export interface KeywordMatch {
  matched: string[];
  missing: string[];
  match_percentage: number;
  top_recommended_keywords: string[];
}

export interface AnalysisResult {
  id?: string;
  resume_id?: string;
  overall_score: number;
  score_label: string;
  summary_evaluation: CategoryScore;
  technical_skills_analysis: CategoryScore;
  soft_skills_analysis: CategoryScore;
  grammar_spelling_analysis: CategoryScore;
  education_projects_analysis: CategoryScore;
  weaknesses_and_missing: string[];
  suggestions_for_improvement: string[];
  keyword_match: KeywordMatch;
  disclaimer: string;
  created_at?: string;
}

export interface ImprovedContent {
  rewritten_objective: string;
  rewritten_summary: string;
  improved_skills: SkillCategory[];
  rewritten_projects: ProjectItem[];
  rewritten_experience: ExperienceItem[];
  suggested_action_verbs: string[];
  grammar_improvements_summary: string;
  job_tailored_highlights: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  created_at?: string;
}

export interface DashboardStats {
  total_analyzed: number;
  latest_score: number;
  average_score: number;
  total_saved: number;
  improvements_applied: number;
}
