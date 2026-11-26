import React, { useState } from 'react';
import { 
  Download, FileText, Check, LayoutTemplate, 
  Palette, Edit3, Eye, Sparkles, Save, ChevronDown, 
  Plus, Trash2, ArrowUpRight
} from 'lucide-react';
import { useResume } from '../context/ResumeContext';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { ModernProfessionalTemplate } from '../components/templates/ModernProfessionalTemplate';
import { MinimalCleanTemplate } from '../components/templates/MinimalCleanTemplate';
import { CorporateExecutiveTemplate } from '../components/templates/CorporateExecutiveTemplate';

interface BuilderPageProps {
  setActivePage: (page: string) => void;
}

export const BuilderPage: React.FC<BuilderPageProps> = ({ setActivePage }) => {
  const { 
    resumeContent, setResumeContent, 
    activeTemplate, setActiveTemplate,
    colorTheme, setColorTheme,
    targetJob
  } = useResume();

  const { user } = useAuth();
  const [editorMode, setEditorMode] = useState<'preview' | 'edit'>('preview');
  const [activeEditSection, setActiveEditSection] = useState<'contact' | 'summary' | 'experience' | 'education' | 'projects' | 'skills'>('contact');
  const [exportingDocx, setExportingDocx] = useState(false);
  const [exportingPdf, setExportingPdf] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  const templates = [
    { id: 'modern_professional', label: 'Modern Professional', desc: 'Crisp navy styling & badge accents' },
    { id: 'minimal_clean', label: 'Minimal Clean', desc: 'Airy layout with maximum ATS legibility' },
    { id: 'corporate_executive', label: 'Corporate Executive', desc: 'Formal executive header & border rules' },
  ];

  const colors = [
    { hex: '#0284C7', label: 'Sky Navy' },
    { hex: '#1E293B', label: 'Classic Slate' },
    { hex: '#059669', label: 'Emerald' },
    { hex: '#7C3AED', label: 'Royal Violet' },
    { hex: '#D97706', label: 'Warm Amber' }
  ];

  // Export DOCX
  const handleDownloadDocx = async () => {
    setExportingDocx(true);
    try {
      const blob = await api.exportDocx(resumeContent, activeTemplate, colorTheme);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const cleanName = (resumeContent.contact.name || 'Resume').replace(/\s+/g, '_');
      a.download = `${cleanName}_${activeTemplate}.docx`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Export DOCX failed', err);
      alert('Could not generate DOCX. Please try again.');
    } finally {
      setExportingDocx(false);
    }
  };

  // Export PDF
  const handleDownloadPdf = async () => {
    setExportingPdf(true);
    try {
      const blob = await api.exportPdf(resumeContent, activeTemplate, colorTheme);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const cleanName = (resumeContent.contact.name || 'Resume').replace(/\s+/g, '_');
      a.download = `${cleanName}_${activeTemplate}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Export PDF failed', err);
      alert('Could not generate PDF. Please try again.');
    } finally {
      setExportingPdf(false);
    }
  };

  // Save to account
  const handleSaveToAccount = async () => {
    setSaveStatus('saving');
    try {
      await api.saveResume({
        title: `${resumeContent.contact.name || 'Candidate'}'s Resume`,
        content: resumeContent,
        target_job: targetJob,
        template: activeTemplate,
        score: 85
      });
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch (err) {
      console.error('Save failed', err);
      setSaveStatus('idle');
      alert('Save failed. Please ensure you are logged in.');
    }
  };

  const renderActiveTemplate = () => {
    switch (activeTemplate) {
      case 'minimal_clean':
        return <MinimalCleanTemplate content={resumeContent} color={colorTheme} />;
      case 'corporate_executive':
        return <CorporateExecutiveTemplate content={resumeContent} color={colorTheme} />;
      case 'modern_professional':
      default:
        return <ModernProfessionalTemplate content={resumeContent} color={colorTheme} />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Top Controls Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Template Selector */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1">
            Template:
          </span>
          {templates.map(tpl => (
            <button
              key={tpl.id}
              onClick={() => setActiveTemplate(tpl.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTemplate === tpl.id 
                  ? 'bg-navy-900 text-white shadow-xs' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tpl.label}
            </button>
          ))}
        </div>

        {/* Color Palette Selector */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1">
            Accent:
          </span>
          {colors.map(c => (
            <button
              key={c.hex}
              onClick={() => setColorTheme(c.hex)}
              title={c.label}
              style={{ backgroundColor: c.hex }}
              className={`w-6 h-6 rounded-full transition-transform ${
                colorTheme === c.hex ? 'ring-2 ring-offset-2 ring-navy-900 scale-110' : 'opacity-80 hover:opacity-100'
              }`}
            />
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Toggle Edit / Preview */}
          <button
            onClick={() => setEditorMode(editorMode === 'preview' ? 'edit' : 'preview')}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors flex items-center gap-1.5"
          >
            {editorMode === 'preview' ? <Edit3 className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{editorMode === 'preview' ? 'Edit Content' : 'View Preview'}</span>
          </button>

          {/* Save to Account */}
          <button
            onClick={handleSaveToAccount}
            disabled={saveStatus === 'saving'}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-1.5"
          >
            {saveStatus === 'saved' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Save className="w-3.5 h-3.5" />}
            <span>{saveStatus === 'saved' ? 'Saved!' : 'Save'}</span>
          </button>

          {/* Download DOCX */}
          <button
            onClick={handleDownloadDocx}
            disabled={exportingDocx}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-navy-900 text-white hover:bg-navy-800 transition-colors flex items-center gap-1.5 shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{exportingDocx ? 'Exporting...' : 'DOCX'}</span>
          </button>

          {/* Download PDF */}
          <button
            onClick={handleDownloadPdf}
            disabled={exportingPdf}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-sky-600 text-white hover:bg-sky-700 shadow-md shadow-sky-600/20 transition-all flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{exportingPdf ? 'Exporting...' : 'Download PDF'}</span>
          </button>
        </div>

      </div>

      {/* Editor & Preview Split */}
      {editorMode === 'edit' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Section Sidebar */}
          <div className="lg:col-span-3 space-y-1 bg-white p-3 rounded-2xl border border-slate-200 h-fit">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 py-1 block">
              Resume Sections
            </span>
            {[
              { id: 'contact', label: 'Contact Info' },
              { id: 'summary', label: 'Summary / Objective' },
              { id: 'experience', label: 'Experience' },
              { id: 'projects', label: 'Projects' },
              { id: 'skills', label: 'Skills' },
              { id: 'education', label: 'Education' }
            ].map(sec => (
              <button
                key={sec.id}
                onClick={() => setActiveEditSection(sec.id as any)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                  activeEditSection === sec.id 
                    ? 'bg-sky-50 text-sky-700' 
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {sec.label}
              </button>
            ))}
          </div>

          {/* Form Editor Area */}
          <div className="lg:col-span-9 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
            
            {/* Contact Form */}
            {activeEditSection === 'contact' && (
              <div className="space-y-4">
                <h3 className="font-bold text-base text-slate-900 border-b pb-2">Contact Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Full Name</label>
                    <input
                      type="text"
                      value={resumeContent.contact.name}
                      onChange={e => setResumeContent(prev => ({ ...prev, contact: { ...prev.contact, name: e.target.value } }))}
                      className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Email</label>
                    <input
                      type="email"
                      value={resumeContent.contact.email}
                      onChange={e => setResumeContent(prev => ({ ...prev, contact: { ...prev.contact, email: e.target.value } }))}
                      className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Phone</label>
                    <input
                      type="text"
                      value={resumeContent.contact.phone}
                      onChange={e => setResumeContent(prev => ({ ...prev, contact: { ...prev.contact, phone: e.target.value } }))}
                      className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Location</label>
                    <input
                      type="text"
                      value={resumeContent.contact.location}
                      onChange={e => setResumeContent(prev => ({ ...prev, contact: { ...prev.contact, location: e.target.value } }))}
                      className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">LinkedIn URL</label>
                    <input
                      type="text"
                      value={resumeContent.contact.linkedin}
                      onChange={e => setResumeContent(prev => ({ ...prev, contact: { ...prev.contact, linkedin: e.target.value } }))}
                      className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">GitHub URL</label>
                    <input
                      type="text"
                      value={resumeContent.contact.github}
                      onChange={e => setResumeContent(prev => ({ ...prev, contact: { ...prev.contact, github: e.target.value } }))}
                      className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Summary Form */}
            {activeEditSection === 'summary' && (
              <div className="space-y-4">
                <h3 className="font-bold text-base text-slate-900 border-b pb-2">Professional Summary</h3>
                <textarea
                  rows={6}
                  value={resumeContent.professional_summary || resumeContent.career_objective}
                  onChange={e => setResumeContent(prev => ({ ...prev, professional_summary: e.target.value }))}
                  className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl leading-relaxed"
                />
              </div>
            )}

            {/* Experience Form */}
            {activeEditSection === 'experience' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b pb-2">
                  <h3 className="font-bold text-base text-slate-900">Work Experience</h3>
                  <button
                    onClick={() => setResumeContent(prev => ({
                      ...prev,
                      experience: [
                        ...prev.experience,
                        { company: 'New Company', role: 'Role Title', location: '', start_date: '2023', end_date: 'Present', current: true, bullet_points: ['Key responsibility or impact'] }
                      ]
                    }))}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-sky-50 text-sky-700 flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Role
                  </button>
                </div>

                {resumeContent.experience.map((exp, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-800">Role #{idx + 1}</span>
                      <button
                        onClick={() => setResumeContent(prev => ({
                          ...prev,
                          experience: prev.experience.filter((_, i) => i !== idx)
                        }))}
                        className="text-rose-600 hover:text-rose-700 text-xs font-semibold"
                      >
                        Delete
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Company"
                        value={exp.company}
                        onChange={e => {
                          const val = e.target.value;
                          setResumeContent(prev => {
                            const exps = [...prev.experience];
                            exps[idx].company = val;
                            return { ...prev, experience: exps };
                          });
                        }}
                        className="text-xs p-2 bg-white border rounded-lg"
                      />
                      <input
                        type="text"
                        placeholder="Role"
                        value={exp.role}
                        onChange={e => {
                          const val = e.target.value;
                          setResumeContent(prev => {
                            const exps = [...prev.experience];
                            exps[idx].role = val;
                            return { ...prev, experience: exps };
                          });
                        }}
                        className="text-xs p-2 bg-white border rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 block mb-1">Bullet Points (One per line)</label>
                      <textarea
                        rows={3}
                        value={exp.bullet_points.join('\n')}
                        onChange={e => {
                          const lines = e.target.value.split('\n');
                          setResumeContent(prev => {
                            const exps = [...prev.experience];
                            exps[idx].bullet_points = lines;
                            return { ...prev, experience: exps };
                          });
                        }}
                        className="w-full text-xs p-2 bg-white border rounded-lg"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Projects Form */}
            {activeEditSection === 'projects' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b pb-2">
                  <h3 className="font-bold text-base text-slate-900">Featured Projects</h3>
                  <button
                    onClick={() => setResumeContent(prev => ({
                      ...prev,
                      projects: [
                        ...prev.projects,
                        { title: 'New Project', role: 'Lead Developer', technologies: ['React', 'Python'], link: '', description: '', bullet_points: ['Accomplished milestone using modular architecture.'] }
                      ]
                    }))}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-sky-50 text-sky-700 flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Project
                  </button>
                </div>

                {resumeContent.projects.map((proj, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-800">Project #{idx + 1}</span>
                      <button
                        onClick={() => setResumeContent(prev => ({
                          ...prev,
                          projects: prev.projects.filter((_, i) => i !== idx)
                        }))}
                        className="text-rose-600 hover:text-rose-700 text-xs font-semibold"
                      >
                        Delete
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Project Title"
                        value={proj.title}
                        onChange={e => {
                          const val = e.target.value;
                          setResumeContent(prev => {
                            const prs = [...prev.projects];
                            prs[idx].title = val;
                            return { ...prev, projects: prs };
                          });
                        }}
                        className="text-xs p-2 bg-white border rounded-lg"
                      />
                      <input
                        type="text"
                        placeholder="Technologies (comma separated)"
                        value={proj.technologies.join(', ')}
                        onChange={e => {
                          const val = e.target.value.split(',').map(s => s.trim());
                          setResumeContent(prev => {
                            const prs = [...prev.projects];
                            prs[idx].technologies = val;
                            return { ...prev, projects: prs };
                          });
                        }}
                        className="text-xs p-2 bg-white border rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 block mb-1">Bullet Points</label>
                      <textarea
                        rows={3}
                        value={proj.bullet_points.join('\n')}
                        onChange={e => {
                          const lines = e.target.value.split('\n');
                          setResumeContent(prev => {
                            const prs = [...prev.projects];
                            prs[idx].bullet_points = lines;
                            return { ...prev, projects: prs };
                          });
                        }}
                        className="w-full text-xs p-2 bg-white border rounded-lg"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Skills Form */}
            {activeEditSection === 'skills' && (
              <div className="space-y-4">
                <h3 className="font-bold text-base text-slate-900 border-b pb-2">Skills Groups</h3>
                {resumeContent.skills.map((sc, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                    <input
                      type="text"
                      value={sc.category}
                      onChange={e => {
                        const val = e.target.value;
                        setResumeContent(prev => {
                          const sks = [...prev.skills];
                          sks[idx].category = val;
                          return { ...prev, skills: sks };
                        });
                      }}
                      className="text-xs font-bold p-1.5 bg-white border rounded-md w-full"
                    />
                    <input
                      type="text"
                      value={sc.skills.join(', ')}
                      onChange={e => {
                        const val = e.target.value.split(',').map(s => s.trim());
                        setResumeContent(prev => {
                          const sks = [...prev.skills];
                          sks[idx].skills = val;
                          return { ...prev, skills: sks };
                        });
                      }}
                      className="text-xs p-1.5 bg-white border rounded-md w-full"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Education Form */}
            {activeEditSection === 'education' && (
              <div className="space-y-4">
                <h3 className="font-bold text-base text-slate-900 border-b pb-2">Education</h3>
                {resumeContent.education.map((edu, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Degree"
                      value={edu.degree}
                      onChange={e => {
                        const val = e.target.value;
                        setResumeContent(prev => {
                          const edus = [...prev.education];
                          edus[idx].degree = val;
                          return { ...prev, education: edus };
                        });
                      }}
                      className="text-xs p-2 bg-white border rounded-md"
                    />
                    <input
                      type="text"
                      placeholder="Institution"
                      value={edu.institution}
                      onChange={e => {
                        const val = e.target.value;
                        setResumeContent(prev => {
                          const edus = [...prev.education];
                          edus[idx].institution = val;
                          return { ...prev, education: edus };
                        });
                      }}
                      className="text-xs p-2 bg-white border rounded-md"
                    />
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>
      ) : (
        /* Live Resume Preview */
        <div className="py-4">
          <div className="max-w-[850px] mx-auto transition-all">
            {renderActiveTemplate()}
          </div>
        </div>
      )}

    </div>
  );
};
