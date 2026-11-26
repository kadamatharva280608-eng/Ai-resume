import React from 'react';
import { ResumeContent } from '../../types/resume';
import { Mail, Phone, MapPin, Linkedin, Github, Globe, ExternalLink } from 'lucide-react';

interface TemplateProps {
  content: ResumeContent;
  color?: string;
  className?: string;
}

export const ModernProfessionalTemplate: React.FC<TemplateProps> = ({
  content,
  color = '#0284C7',
  className = ''
}) => {
  const contact = content.contact;
  const summary = content.professional_summary || content.career_objective;

  return (
    <div 
      className={`bg-white text-slate-800 p-8 sm:p-10 shadow-lg rounded-xl font-sans max-w-[850px] mx-auto border border-slate-200 transition-all ${className}`}
      id="resume-preview-node"
    >
      {/* Header */}
      <div className="border-b-2 pb-5" style={{ borderColor: color }}>
        <h1 className="text-3xl font-extrabold tracking-tight" style={{ color }}>
          {contact.name || "Alex Morgan"}
        </h1>
        {content.skills.length > 0 && content.skills[0].skills.length > 0 && (
          <p className="text-sm font-semibold text-slate-600 mt-1 tracking-wide uppercase">
            {content.skills[0].skills.slice(0, 3).join(" • ")} Specialist
          </p>
        )}

        {/* Contact info bar */}
        <div className="flex flex-wrap items-center gap-y-1.5 gap-x-4 mt-3 text-xs text-slate-600">
          {contact.email && (
            <div className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" style={{ color }} />
              <span>{contact.email}</span>
            </div>
          )}
          {contact.phone && (
            <div className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" style={{ color }} />
              <span>{contact.phone}</span>
            </div>
          )}
          {contact.location && (
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" style={{ color }} />
              <span>{contact.location}</span>
            </div>
          )}
          {contact.linkedin && (
            <div className="flex items-center gap-1.5">
              <Linkedin className="w-3.5 h-3.5" style={{ color }} />
              <span>{contact.linkedin}</span>
            </div>
          )}
          {contact.github && (
            <div className="flex items-center gap-1.5">
              <Github className="w-3.5 h-3.5" style={{ color }} />
              <span>{contact.github}</span>
            </div>
          )}
        </div>
      </div>

      {/* Professional Summary */}
      {summary && (
        <div className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-2" style={{ color }}>
            <span>Professional Summary</span>
            <span className="flex-1 h-px bg-slate-200" />
          </h2>
          <p className="text-xs leading-relaxed text-slate-700">
            {summary}
          </p>
        </div>
      )}

      {/* Skills */}
      {content.skills.length > 0 && (
        <div className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-2.5 flex items-center gap-2" style={{ color }}>
            <span>Technical & Professional Competencies</span>
            <span className="flex-1 h-px bg-slate-200" />
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {content.skills.map((sc, i) => (
              <div key={i} className="bg-slate-50 border border-slate-100 rounded-lg p-2.5">
                <span className="font-bold text-slate-800 block text-[11px] mb-1">{sc.category}</span>
                <span className="text-slate-600 leading-normal">{sc.skills.join(', ')}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {content.experience.length > 0 && (
        <div className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color }}>
            <span>Professional Experience</span>
            <span className="flex-1 h-px bg-slate-200" />
          </h2>
          <div className="space-y-4">
            {content.experience.map((exp, i) => (
              <div key={i} className="text-xs">
                <div className="flex items-baseline justify-between">
                  <span className="font-bold text-slate-900 text-sm">{exp.role}</span>
                  <span className="text-slate-500 text-[11px] font-medium">
                    {exp.start_date} {exp.start_date && (exp.end_date || exp.current) ? '–' : ''} {exp.end_date || (exp.current ? 'Present' : '')}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 mb-1.5 font-medium">
                  <span style={{ color }}>{exp.company}</span>
                  {exp.location && <span>• {exp.location}</span>}
                </div>
                <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700">
                  {exp.bullet_points.map((bp, j) => (
                    <li key={j} className="leading-relaxed">{bp}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {content.projects.length > 0 && (
        <div className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color }}>
            <span>Featured Technical Projects</span>
            <span className="flex-1 h-px bg-slate-200" />
          </h2>
          <div className="space-y-3.5">
            {content.projects.map((proj, i) => (
              <div key={i} className="text-xs">
                <div className="flex items-baseline justify-between">
                  <span className="font-bold text-slate-900 text-[13px]">{proj.title}</span>
                  {proj.link && (
                    <span className="text-[11px] text-slate-500 font-mono">{proj.link}</span>
                  )}
                </div>
                {proj.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1 my-1">
                    {proj.technologies.map((t, k) => (
                      <span key={k} className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-sky-50 text-sky-700 border border-sky-100">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
                {proj.description && (
                  <p className="text-slate-600 mb-1 leading-relaxed">{proj.description}</p>
                )}
                <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700">
                  {proj.bullet_points.map((bp, j) => (
                    <li key={j} className="leading-relaxed">{bp}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {content.education.length > 0 && (
        <div className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-2.5 flex items-center gap-2" style={{ color }}>
            <span>Education</span>
            <span className="flex-1 h-px bg-slate-200" />
          </h2>
          <div className="space-y-2 text-xs">
            {content.education.map((edu, i) => (
              <div key={i} className="flex items-baseline justify-between">
                <div>
                  <span className="font-bold text-slate-900">{edu.degree}</span>
                  {edu.institution && <span className="text-slate-600"> — {edu.institution}</span>}
                  {edu.gpa && <span className="text-slate-500 font-medium ml-2">• GPA: {edu.gpa}</span>}
                </div>
                {edu.graduation_year && (
                  <span className="text-slate-500 text-[11px] font-medium shrink-0">{edu.graduation_year}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {content.certifications.length > 0 && (
        <div className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-2" style={{ color }}>
            <span>Certifications & Credentials</span>
            <span className="flex-1 h-px bg-slate-200" />
          </h2>
          <ul className="list-disc list-outside ml-4 text-xs text-slate-700 space-y-0.5">
            {content.certifications.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
