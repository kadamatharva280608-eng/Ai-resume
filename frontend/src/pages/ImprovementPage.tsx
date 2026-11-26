import React, { useState, useEffect } from 'react';
import { 
  Wand2, CheckCircle2, ArrowRight, Sparkles, 
  RefreshCw, Check, Copy, Layers, Briefcase, 
  Code, BookOpen, AlertCircle, Eye
} from 'lucide-react';
import { useResume } from '../context/ResumeContext';

interface ImprovementPageProps {
  setActivePage: (page: string) => void;
}

export const ImprovementPage: React.FC<ImprovementPageProps> = ({ setActivePage }) => {
  const { 
    resumeContent, targetJob,
    improvedContent, runImprovement, isImproving,
    applyImprovementsToBuilder
  } = useResume();

  const [applied, setApplied] = useState(false);
  const [copiedVerb, setCopiedVerb] = useState('');
  const [activeTab, setActiveTab] = useState<'summary' | 'projects' | 'experience' | 'skills'>('summary');

  useEffect(() => {
    if (!improvedContent && !isImproving) {
      runImprovement();
    }
  }, []);

  const handleApplyAll = () => {
    applyImprovementsToBuilder();
    setApplied(true);
    setTimeout(() => {
      setActivePage('builder');
    }, 900);
  };

  const handleCopyVerb = (verb: string) => {
    navigator.clipboard.writeText(verb);
    setCopiedVerb(verb);
    setTimeout(() => setCopiedVerb(''), 1500);
  };

  if (isImproving && !improvedContent) {
    return (
      <div className="max-w-2xl mx-auto my-20 p-8 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mx-auto shadow-sm animate-pulse">
          <Wand2 className="w-8 h-8 animate-spin" />
        </div>
        <h2 className="text-2xl font-bold text-navy-900">
          Generating AI Improvements...
        </h2>
        <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
          Rewriting career summary, structuring technical domains, polishing project bullets with STAR method action verbs, and aligning with target role.
        </p>
      </div>
    );
  }

  const imp = improvedContent;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-bold border border-sky-100 mb-1.5">
            <Wand2 className="w-4 h-4" /> AI Resume Rewriting Engine
          </div>
          <h1 className="text-3xl font-extrabold text-navy-900 tracking-tight">
            AI Resume Improvement
          </h1>
          <p className="text-xs text-slate-600 mt-0.5">
            Compare original draft against AI-enhanced professional phrasing. Never hallucinates false achievements.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => runImprovement()}
            disabled={isImproving}
            className="px-4 py-2.5 rounded-xl text-xs font-bold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-1.5"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isImproving ? 'animate-spin' : ''}`} />
            <span>Regenerate</span>
          </button>
          <button
            onClick={handleApplyAll}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-md ${
              applied 
                ? 'bg-emerald-600 text-white shadow-emerald-600/20' 
                : 'bg-sky-600 hover:bg-sky-700 text-white shadow-sky-600/20'
            }`}
          >
            {applied ? <Check className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
            <span>{applied ? 'Applied! Opening Builder...' : 'Apply Improvements to Builder'}</span>
          </button>
        </div>
      </div>

      {/* Suggested Action Verbs Banner */}
      {imp && imp.suggested_action_verbs && (
        <div className="bg-gradient-to-r from-sky-50 via-brand-50 to-white border border-sky-100 rounded-2xl p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-sky-900 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
              High-Impact Power Verbs (Click to Copy)
            </span>
            {copiedVerb && (
              <span className="text-[11px] font-bold text-emerald-600 animate-fade-in">
                Copied "{copiedVerb}"!
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {imp.suggested_action_verbs.map((verb, idx) => (
              <button
                key={idx}
                onClick={() => handleCopyVerb(verb)}
                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 hover:border-sky-400 hover:bg-sky-50/50 text-slate-700 transition-all flex items-center gap-1 shadow-2xs"
              >
                <span>{verb}</span>
                <Copy className="w-3 h-3 text-slate-400" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 overflow-x-auto pb-1 text-xs font-bold">
        {[
          { id: 'summary', label: 'Summary & Objective', icon: Briefcase },
          { id: 'projects', label: 'Project Descriptions', icon: BookOpen },
          { id: 'experience', label: 'Work Experience', icon: Layers },
          { id: 'skills', label: 'Categorized Skills', icon: Code },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap ${
                isActive 
                  ? 'bg-navy-900 text-white shadow-sm' 
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Summary & Objective */}
      {activeTab === 'summary' && imp && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Original */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                Original Draft
              </span>
              <span className="text-xs text-slate-400">Baseline Content</span>
            </div>
            <div className="text-xs text-slate-600 leading-relaxed p-4 bg-slate-50 border border-slate-200/60 rounded-2xl min-h-[140px]">
              {resumeContent.professional_summary || resumeContent.career_objective || (
                <span className="text-slate-400 italic">No summary provided in the original resume.</span>
              )}
            </div>
          </div>

          {/* AI Improved */}
          <div className="bg-sky-50/40 border border-sky-200 rounded-3xl p-6 shadow-xs space-y-3 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-100 px-2 py-0.5 rounded flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-sky-600" /> AI-Enhanced Professional Phrasing
              </span>
              <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Recruiter Optimized
              </span>
            </div>
            <div className="text-xs text-slate-800 leading-relaxed p-4 bg-white border border-sky-200 rounded-2xl min-h-[140px] shadow-xs">
              {imp.rewritten_summary || imp.rewritten_objective}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Projects */}
      {activeTab === 'projects' && imp && (
        <div className="space-y-6">
          {imp.rewritten_projects.map((proj, idx) => {
            const originalProj = resumeContent.projects[idx] || null;
            return (
              <div key={idx} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="font-bold text-sm text-slate-900">{proj.title}</h3>
                  <div className="flex flex-wrap gap-1">
                    {proj.technologies.map((t, k) => (
                      <span key={k} className="px-2 py-0.5 rounded text-[10px] font-semibold bg-sky-50 text-sky-700 border border-sky-100">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Original Bullets */}
                  <div className="p-3 bg-slate-50 border border-slate-200/60 rounded-2xl space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      Original Bullet Statements
                    </span>
                    <ul className="list-disc list-outside ml-4 text-xs text-slate-600 space-y-1.5">
                      {originalProj?.bullet_points.map((bp, bidx) => (
                        <li key={bidx}>{bp}</li>
                      )) || <li className="italic text-slate-400">No original bullets.</li>}
                    </ul>
                  </div>

                  {/* AI Rewritten Bullets */}
                  <div className="p-3 bg-sky-50/40 border border-sky-200 rounded-2xl space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 block flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-sky-600" /> STAR Method Phrasing (Action + Metric)
                    </span>
                    <ul className="list-disc list-outside ml-4 text-xs text-slate-800 space-y-1.5 font-medium">
                      {proj.bullet_points.map((bp, bidx) => (
                        <li key={bidx} className="text-slate-900">{bp}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 3: Experience */}
      {activeTab === 'experience' && imp && (
        <div className="space-y-6">
          {imp.rewritten_experience.map((exp, idx) => {
            const originalExp = resumeContent.experience[idx] || null;
            return (
              <div key={idx} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-bold text-sm text-slate-900">{exp.role}</h3>
                    <span className="text-xs text-slate-500 font-medium">{exp.company}</span>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">
                    {exp.start_date} {exp.end_date ? `– ${exp.end_date}` : ''}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Original Bullets */}
                  <div className="p-3 bg-slate-50 border border-slate-200/60 rounded-2xl space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      Original Statements
                    </span>
                    <ul className="list-disc list-outside ml-4 text-xs text-slate-600 space-y-1.5">
                      {originalExp?.bullet_points.map((bp, bidx) => (
                        <li key={bidx}>{bp}</li>
                      )) || <li className="italic text-slate-400">No original statements.</li>}
                    </ul>
                  </div>

                  {/* AI Rewritten Bullets */}
                  <div className="p-3 bg-sky-50/40 border border-sky-200 rounded-2xl space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 block flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-sky-600" /> Polished with Active Verbs
                    </span>
                    <ul className="list-disc list-outside ml-4 text-xs text-slate-900 space-y-1.5 font-medium">
                      {exp.bullet_points.map((bp, bidx) => (
                        <li key={bidx}>{bp}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 4: Skills */}
      {activeTab === 'skills' && imp && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900">
              Categorized Technical & Domain Architecture
            </h3>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              Structured into Clear ATS Buckets
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {imp.improved_skills.map((sc, i) => (
              <div key={i} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                <span className="font-bold text-xs text-slate-900 block">{sc.category}</span>
                <div className="flex flex-wrap gap-1.5">
                  {sc.skills.map((s, j) => (
                    <span key={j} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white text-slate-700 border border-slate-200">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bottom CTA */}
      <div className="pt-4 flex items-center justify-end gap-3">
        <button
          onClick={() => setActivePage('builder')}
          className="px-6 py-3 rounded-xl font-bold text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
        >
          Skip to Builder Preview
        </button>
        <button
          onClick={handleApplyAll}
          className="px-6 py-3 rounded-xl font-bold text-xs bg-sky-600 hover:bg-sky-700 text-white shadow-md shadow-sky-600/20 transition-all flex items-center gap-2"
        >
          <span>Apply All Improvements to Builder</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
