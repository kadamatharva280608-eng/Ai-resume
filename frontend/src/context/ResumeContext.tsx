import React, { createContext, useContext, useState } from 'react';
import { ResumeContent, AnalysisResult, ImprovedContent } from '../types/resume';
import { api } from '../services/api';

const defaultResume: ResumeContent = {
  contact: {
    name: "Alex Morgan",
    email: "alex.morgan@email.edu",
    phone: "+1 (555) 349-2041",
    location: "Austin, TX",
    linkedin: "linkedin.com/in/alexmorgan-cs",
    github: "github.com/alexmorgan-dev",
    portfolio: ""
  },
  career_objective: "Dedicated Computer Science graduate looking to secure an entry-level software engineering role to apply modern full-stack development skills and collaborate on impactful real-world software products.",
  professional_summary: "",
  skills: [
    { category: "Programming Languages", skills: ["Python", "JavaScript", "TypeScript", "SQL", "HTML5/CSS3"] },
    { category: "Frameworks & Libraries", skills: ["React", "FastAPI", "Express.js", "Node.js", "Tailwind CSS"] },
    { category: "Tools & Infrastructure", skills: ["Git", "GitHub", "Docker", "Postman", "Linux", "VS Code"] }
  ],
  experience: [
    {
      company: "TechSpark Solutions",
      role: "Software Engineering Intern",
      location: "Austin, TX",
      start_date: "Jun 2024",
      end_date: "Aug 2024",
      current: false,
      bullet_points: [
        "Collaborated with an agile engineering squad of 6 to build modular UI components using React and TypeScript.",
        "Engineered RESTful API endpoints in FastAPI, improving response speeds for internal lookup queries by 25%.",
        "Participated in daily standups, code reviews, and resolved 18+ high-priority frontend bug tickets."
      ]
    }
  ],
  education: [
    {
      institution: "University of Texas at Austin",
      degree: "Bachelor of Science in Computer Science",
      field_of_study: "Computer Science",
      graduation_year: "2024",
      gpa: "3.8/4.0",
      highlights: ["Dean's Honor List (2022-2024)", "President of ACM Student Chapter"]
    }
  ],
  projects: [
    {
      title: "CampusMarket - Student Marketplace",
      role: "Full-Stack Developer",
      technologies: ["React", "FastAPI", "MongoDB", "Tailwind CSS"],
      link: "github.com/alexmorgan-dev/campus-market",
      description: "A peer-to-peer textbook and campus goods exchange platform serving 450+ verified university students.",
      bullet_points: [
        "Architected end-to-end full stack architecture with JWT authentication and responsive mobile-first UI.",
        "Integrated keyword search filters and category tags, boosting item discovery rate by 40%."
      ]
    },
    {
      title: "TaskPulse - Smart Task Prioritizer",
      role: "Creator",
      technologies: ["Python", "SQLite", "Pytest"],
      link: "github.com/alexmorgan-dev/taskpulse",
      description: "Automated command-line workflow optimizer sorting pending deliverables by urgency algorithms.",
      bullet_points: [
        "Engineered an efficient heuristic sorting engine handling over 500 tasks per second.",
        "Wrote automated unit test suites achieving 92% branch test coverage."
      ]
    }
  ],
  certifications: [
    "AWS Certified Cloud Practitioner",
    "Meta Front-End Developer Specialization"
  ]
};

interface ResumeContextType {
  resumeId: string | null;
  fileName: string;
  resumeContent: ResumeContent;
  rawText: string;
  targetJob: string;
  analysisResult: AnalysisResult | null;
  improvedContent: ImprovedContent | null;
  activeTemplate: 'modern_professional' | 'minimal_clean' | 'corporate_executive';
  colorTheme: string;
  isAnalyzing: boolean;
  isImproving: boolean;
  setResumeId: (id: string | null) => void;
  setFileName: (name: string) => void;
  setResumeContent: React.Dispatch<React.SetStateAction<ResumeContent>>;
  setRawText: (text: string) => void;
  setTargetJob: (job: string) => void;
  setAnalysisResult: (res: AnalysisResult | null) => void;
  setImprovedContent: (imp: ImprovedContent | null) => void;
  setActiveTemplate: (tpl: 'modern_professional' | 'minimal_clean' | 'corporate_executive') => void;
  setColorTheme: (hex: string) => void;
  loadSampleResume: (sampleData: any) => void;
  runAnalysis: (customContent?: ResumeContent, customJob?: string) => Promise<AnalysisResult>;
  runImprovement: (customContent?: ResumeContent, customJob?: string) => Promise<ImprovedContent>;
  applyImprovementsToBuilder: () => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const ResumeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [resumeId, setResumeId] = useState<string | null>("demo-resume-1");
  const [fileName, setFileName] = useState<string>("Alex_Morgan_CS_Resume.pdf");
  const [resumeContent, setResumeContent] = useState<ResumeContent>(defaultResume);
  const [rawText, setRawText] = useState<string>("");
  const [targetJob, setTargetJob] = useState<string>(
    "Junior Full-Stack Software Engineer. Requirements: React, TypeScript, Python, REST APIs, Git, relational or document databases, and strong problem-solving skills."
  );
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [improvedContent, setImprovedContent] = useState<ImprovedContent | null>(null);
  const [activeTemplate, setActiveTemplate] = useState<'modern_professional' | 'minimal_clean' | 'corporate_executive'>('modern_professional');
  const [colorTheme, setColorTheme] = useState<string>("#0284C7");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isImproving, setIsImproving] = useState(false);

  const loadSampleResume = (sample: any) => {
    setResumeId(sample.id || "sample-loaded");
    setFileName(`${sample.title.split(" - ")[0].replace(" ", "_")}_Resume.pdf`);
    setResumeContent(sample.resume);
    setTargetJob(sample.target_job || "");
    setAnalysisResult(null);
    setImprovedContent(null);
  };

  const runAnalysis = async (customContent?: ResumeContent, customJob?: string): Promise<AnalysisResult> => {
    setIsAnalyzing(true);
    try {
      const content = customContent || resumeContent;
      const job = customJob !== undefined ? customJob : targetJob;
      const res = await api.analyzeResume(resumeId || 'res-1', content, rawText, job);
      setAnalysisResult(res);
      return res;
    } finally {
      setIsAnalyzing(false);
    }
  };

  const runImprovement = async (customContent?: ResumeContent, customJob?: string): Promise<ImprovedContent> => {
    setIsImproving(true);
    try {
      const content = customContent || resumeContent;
      const job = customJob !== undefined ? customJob : targetJob;
      const res = await api.improveResume(content, job);
      setImprovedContent(res);
      return res;
    } finally {
      setIsImproving(false);
    }
  };

  const applyImprovementsToBuilder = () => {
    if (!improvedContent) return;
    setResumeContent(prev => ({
      ...prev,
      career_objective: improvedContent.rewritten_objective || prev.career_objective,
      professional_summary: improvedContent.rewritten_summary || prev.professional_summary,
      skills: improvedContent.improved_skills.length ? improvedContent.improved_skills : prev.skills,
      projects: improvedContent.rewritten_projects.length ? improvedContent.rewritten_projects : prev.projects,
      experience: improvedContent.rewritten_experience.length ? improvedContent.rewritten_experience : prev.experience,
    }));
  };

  return (
    <ResumeContext.Provider
      value={{
        resumeId,
        fileName,
        resumeContent,
        rawText,
        targetJob,
        analysisResult,
        improvedContent,
        activeTemplate,
        colorTheme,
        isAnalyzing,
        isImproving,
        setResumeId,
        setFileName,
        setResumeContent,
        setRawText,
        setTargetJob,
        setAnalysisResult,
        setImprovedContent,
        setActiveTemplate,
        setColorTheme,
        loadSampleResume,
        runAnalysis,
        runImprovement,
        applyImprovementsToBuilder
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error('useResume must be used within a ResumeProvider');
  return ctx;
};
