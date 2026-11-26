import React from 'react';
import { ResumeContent } from '../../types/resume';

interface TemplateProps {
  content: ResumeContent;
  color?: string;
  className?: string;
}

export const CorporateExecutiveTemplate: React.FC<TemplateProps> = ({
  content,
  color = '#0B132B',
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
      className={`bg-white text-slate-900 p-8 sm:p-10 shadow-lg rounded-xl font-serif max-w-[850px] mx-auto border-2 border-slate-300 transition-all ${className}`}
      id="resume-preview-node"
    >
      {/* Header */}
      <div className="text-center pb-5 border-b-2" style={{ borderColor: color }}>
        <h1 className="text-3xl font-extrabold uppercase tracking-widest text-slate-950 font-sans">
          {contact.name || "Alex Morgan"}
        </h1>
        {contactItems.length > 0 && (
          <p className="text-xs text-slate-600 mt-2 font-sans tracking-wide">
            {contactItems.join('  ♦  ')}
          </p>
        )}
      </div>

      {/* Summary */}
      {summary && (
        <div className="mt-5">
          <div className="bg-slate-100 py-1 px-3 mb-2 border-l-4" style={{ borderColor: color }}>
            <h2 className="text-xs font-bold uppercase tracking-wider font-sans" style={{ color }}>
              Executive Profile & Summary
            </h2>
          </div>
          <p className="text-xs leading-relaxed text-slate-800 italic px-1">
            "{summary}"
          </p>
        </div>
      )}

      {/* Experience */}
      {content.experience.length > 0 && (
        <div className="mt-5">
          <div className="bg-slate-100 py-1 px-3 mb-2.5 border-l-4" style={{ borderColor: color }}>
            <h2 className="text-xs font-bold uppercase tracking-wider font-sans" style={{ color }}>
              Professional Career History
            </h2>
          </div>
          <div className="space-y-4 px-1">
            {content.experience.map((exp, i) => (
              <div key={i} className="text-xs">
                <div className="flex justify-between items-baseline font-sans">
                  <div>
                    <span className="font-bold text-slate-950 text-sm">{exp.role}</span>
                    <span className="text-slate-700 ml-2 font-medium">| {exp.company}</span>
                  </div>
                  <span className="text-slate-600 text-[11px] font-semibold">
                    {exp.start_date} {exp.start_date && (exp.end_date || exp.current) ? '–' : ''} {exp.end_date || (exp.current ? 'Present' : '')}
                  </span>
                </div>
                <ul className="list-disc list-outside ml-4 mt-1.5 space-y-1 text-slate-800 font-sans">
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
          <div className="bg-slate-100 py-1 px-3 mb-2.5 border-l-4" style={{ borderColor: color }}>
            <h2 className="text-xs font-bold uppercase tracking-wider font-sans" style={{ color }}>
              Key Initiatives & Deliverables
            </h2>
          </div>
          <div className="space-y-3 px-1">
            {content.projects.map((proj, i) => (
              <div key={i} className="text-xs font-sans">
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-slate-950 text-[13px]">{proj.title}</span>
                  {proj.link && <span className="text-[11px] text-slate-500">{proj.link}</span>}
                </div>
                {proj.technologies.length > 0 && (
                  <p className="text-[11px] text-slate-600 font-medium my-0.5">
                    Stack: {proj.technologies.join(', ')}
                  </p>
                )}
                <ul className="list-disc list-outside ml-4 mt-1 space-y-1 text-slate-800">
                  {proj.bullet_points.map((bp, j) => (
                    <li key={j} className="leading-relaxed">{bp}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {content.skills.length > 0 && (
        <div className="mt-5">
          <div className="bg-slate-100 py-1 px-3 mb-2 border-l-4" style={{ borderColor: color }}>
            <h2 className="text-xs font-bold uppercase tracking-wider font-sans" style={{ color }}>
              Areas of Expertise & Competencies
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs font-sans px-1">
            {content.skills.map((sc, i) => (
              <div key={i} className="border-b border-slate-200 pb-1.5">
                <span className="font-bold text-slate-900 block text-[11px]">{sc.category}</span>
                <span className="text-slate-700">{sc.skills.join(', ')}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {content.education.length > 0 && (
        <div className="mt-5">
          <div className="bg-slate-100 py-1 px-3 mb-2 border-l-4" style={{ borderColor: color }}>
            <h2 className="text-xs font-bold uppercase tracking-wider font-sans" style={{ color }}>
              Academic Qualifications
            </h2>
          </div>
          <div className="space-y-1.5 text-xs font-sans px-1">
            {content.education.map((edu, i) => (
              <div key={i} className="flex justify-between">
                <div>
                  <span className="font-bold text-slate-950">{edu.degree}</span>
                  {edu.institution && <span className="text-slate-700">, {edu.institution}</span>}
                  {edu.gpa && <span className="text-slate-500 ml-2">• GPA {edu.gpa}</span>}
                </div>
                {edu.graduation_year && (
                  <span className="text-slate-600 font-semibold">{edu.graduation_year}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
