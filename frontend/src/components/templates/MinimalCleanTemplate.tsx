import React from 'react';
import { ResumeContent } from '../../types/resume';

interface TemplateProps {
  content: ResumeContent;
  color?: string;
  className?: string;
}

export const MinimalCleanTemplate: React.FC<TemplateProps> = ({
  content,
  color = '#1E293B',
  className = ''
}) => {
  const contact = content.contact;
  const summary = content.professional_summary || content.career_objective;

  const contactItems = [
    contact.email,
    contact.phone,
    contact.location,
    contact.linkedin,
    contact.github
  ].filter(Boolean);

  return (
    <div 
      className={`bg-white text-slate-900 p-8 sm:p-10 shadow-lg rounded-xl font-sans max-w-[850px] mx-auto border border-slate-200 transition-all ${className}`}
      id="resume-preview-node"
    >
      {/* Header */}
      <div className="pb-4 border-b border-slate-300">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          {contact.name || "Alex Morgan"}
        </h1>
        {contactItems.length > 0 && (
          <p className="text-xs text-slate-600 mt-1 font-mono tracking-tight">
            {contactItems.join('  |  ')}
          </p>
        )}
      </div>

      {/* Summary */}
      {summary && (
        <div className="mt-4">
          <h2 className="text-xs font-bold tracking-wider uppercase text-slate-800 pb-1 border-b border-slate-200 mb-2">
            Summary
          </h2>
          <p className="text-xs leading-relaxed text-slate-700">
            {summary}
          </p>
        </div>
      )}

      {/* Skills */}
      {content.skills.length > 0 && (
        <div className="mt-4">
          <h2 className="text-xs font-bold tracking-wider uppercase text-slate-800 pb-1 border-b border-slate-200 mb-2">
            Technical Proficiencies
          </h2>
          <div className="space-y-1 text-xs">
            {content.skills.map((sc, i) => (
              <div key={i}>
                <span className="font-semibold text-slate-800">{sc.category}: </span>
                <span className="text-slate-700">{sc.skills.join(', ')}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {content.experience.length > 0 && (
        <div className="mt-4">
          <h2 className="text-xs font-bold tracking-wider uppercase text-slate-800 pb-1 border-b border-slate-200 mb-2">
            Experience
          </h2>
          <div className="space-y-3.5">
            {content.experience.map((exp, i) => (
              <div key={i} className="text-xs">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>{exp.role} — {exp.company}</span>
                  <span className="font-normal text-slate-500 font-mono text-[11px]">
                    {exp.start_date} {exp.start_date && (exp.end_date || exp.current) ? '–' : ''} {exp.end_date || (exp.current ? 'Present' : '')}
                  </span>
                </div>
                <ul className="list-disc list-outside ml-4 mt-1 space-y-1 text-slate-700">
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
        <div className="mt-4">
          <h2 className="text-xs font-bold tracking-wider uppercase text-slate-800 pb-1 border-b border-slate-200 mb-2">
            Projects
          </h2>
          <div className="space-y-3">
            {content.projects.map((proj, i) => (
              <div key={i} className="text-xs">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>
                    {proj.title}
                    {proj.technologies.length > 0 && (
                      <span className="font-normal text-slate-500 ml-1.5">
                        ({proj.technologies.join(', ')})
                      </span>
                    )}
                  </span>
                  {proj.link && (
                    <span className="font-normal text-slate-500 font-mono text-[11px]">{proj.link}</span>
                  )}
                </div>
                {proj.description && (
                  <p className="text-slate-700 mt-0.5">{proj.description}</p>
                )}
                <ul className="list-disc list-outside ml-4 mt-1 space-y-1 text-slate-700">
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
        <div className="mt-4">
          <h2 className="text-xs font-bold tracking-wider uppercase text-slate-800 pb-1 border-b border-slate-200 mb-2">
            Education
          </h2>
          <div className="space-y-1.5 text-xs">
            {content.education.map((edu, i) => (
              <div key={i} className="flex justify-between">
                <div>
                  <span className="font-bold text-slate-900">{edu.degree}</span>
                  {edu.institution && <span>, {edu.institution}</span>}
                  {edu.gpa && <span className="text-slate-500 ml-2">• GPA {edu.gpa}</span>}
                </div>
                {edu.graduation_year && (
                  <span className="text-slate-500 font-mono text-[11px]">{edu.graduation_year}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {content.certifications.length > 0 && (
        <div className="mt-4">
          <h2 className="text-xs font-bold tracking-wider uppercase text-slate-800 pb-1 border-b border-slate-200 mb-2">
            Certifications
          </h2>
          <p className="text-xs text-slate-700 leading-normal">
            {content.certifications.join('  •  ')}
          </p>
        </div>
      )}
    </div>
  );
};
