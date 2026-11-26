import React, { useEffect } from 'react';
import { 
  BarChart3, CheckCircle2, AlertTriangle, XCircle, 
  Sparkles, ArrowRight, Wand2, RefreshCw, FileText, 
  HelpCircle, ShieldAlert, Award, Compass, BookOpen, Code,
  ThumbsUp, AlertCircle
} from 'lucide-react';
import { useResume } from '../context/ResumeContext';
import { ScoreGauge } from '../components/ScoreGauge';

interface AnalysisPageProps {
  setActivePage: (page: string) => void;
}

export const AnalysisPage: React.FC<AnalysisPageProps> = ({ setActivePage }) => {
  const { 
    analysisResult, runAnalysis, isAnalyzing, 
    resumeContent, targetJob 
  } = useResume();

  useEffect(() => {
    // If no analysis is loaded yet, run automatically
    if (!analysisResult && !isAnalyzing) {
      runAnalysis();
    }
  }, []);

  if (isAnalyzing && !analysisResult) {
    return (
      <div className="max-w-2xl mx-auto my-20 p-8 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mx-auto shadow-sm animate-pulse">
          <Sparkles className="w-8 h-8 animate-spin" />
        </div>
        <h2 className="text-2xl font-bold text-navy-900">
          Analyzing Your Resume with Generative AI...
        </h2>
        <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
          Evaluating professional summary quality, technical stack coverage, action-verb strength, metric presence, and target job keywords.
        </p>
      </div>
    );
  }

  const res = analysisResult;

  if (!res) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 bg-white border border-slate-200 rounded-3xl text-center space-y-4">
        <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto" />
        <h3 className="text-lg font-bold text-slate-800">No Analysis Available</h3>
        <p className="text-xs text-slate-500">
          Please upload a resume first or run analysis on the default profile.
        </p>
        <button
          onClick={() => runAnalysis()}
          className="px-5 py-2.5 rounded-xl text-xs font-bold bg-sky-600 text-white hover:bg-sky-700"
        >
          Run Analysis Now
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Top Banner / Disclaimer */}
      <div className="bg-amber-50 border border-amber-200/90 rounded-2xl p-4 flex items-start gap-3 shadow-xs">
        <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-900 leading-relaxed">
          <span className="font-bold">AI Diagnostic Evaluation Disclaimer: </span>
          {res.disclaimer} All feedback is intended as actionable guidance to improve recruiter engagement and ATS readability.
        </div>
      </div>

      {/* Main Score & Top Diagnostic Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Card: 1. Estimated Quality Score out of 100 */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col items-center justify-between text-center relative overflow-hidden">
          <div className="w-full flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-100 px-2.5 py-1 rounded-md">
              Diagnostic Score
            </span>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
              res.overall_score >= 85 ? 'bg-emerald-100 text-emerald-800' :
              res.overall_score >= 75 ? 'bg-sky-100 text-sky-800' :
              res.overall_score >= 60 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
            }`}>
              {res.score_label}
            </span>
          </div>

          <div className="my-3">
            <ScoreGauge 
              score={res.overall_score} 
              size={190} 
              strokeWidth={15} 
              label="Resume Health Score" 
              subtitle="Calculated over 9 dimensions"
            />
          </div>

          <div className="w-full pt-4 border-t border-slate-100">
            <button
              onClick={() => setActivePage('improve')}
              className="w-full py-3 rounded-xl font-bold text-xs bg-sky-600 text-white hover:bg-sky-700 shadow-md shadow-sky-600/20 transition-all flex items-center justify-center gap-2"
            >
              <Wand2 className="w-4 h-4" />
              <span>Improve with AI Rewriter</span>
            </button>
          </div>
        </div>

        {/* Center & Right: 9. Job Description Keyword Matching */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2.5 py-1 rounded-md inline-block mb-1">
                Dimension 9: ATS Keyword Match
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Job Description Keyword Alignment
              </h3>
            </div>
            <div className="text-right">
              <span className="text-2xl font-black text-sky-600">
                {res.keyword_match.match_percentage}%
              </span>
              <span className="text-[10px] text-slate-400 block font-semibold">Matched Density</span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
            <div 
              className="bg-gradient-to-r from-sky-500 to-emerald-500 h-full rounded-full transition-all duration-1000"
              style={{ width: `${res.keyword_match.match_percentage}%` }}
            />
          </div>

          {/* Matched Keywords */}
          <div>
            <span className="text-xs font-bold text-slate-700 block mb-2">
              Found in Your Resume ({res.keyword_match.matched.length})
            </span>
            <div className="flex flex-wrap gap-1.5">
              {res.keyword_match.matched.map((kw, i) => (
                <span key={i} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/80 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" /> {kw}
                </span>
              ))}
            </div>
          </div>

          {/* Missing Keywords */}
          {res.keyword_match.missing.length > 0 && (
            <div>
              <span className="text-xs font-bold text-amber-800 block mb-2">
                Recommended Keywords to Add ({res.keyword_match.missing.length})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {res.keyword_match.missing.map((kw, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200/80 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3 text-amber-600" /> {kw}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Detailed Dimensions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* 2. Professional Summary Evaluation */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                <FileText className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-sm text-slate-900">
                2. Professional Summary Evaluation
              </h4>
            </div>
            <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-sky-50 text-sky-700">
              {res.summary_evaluation.score}/100
            </span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {res.summary_evaluation.feedback}
          </p>
          {res.summary_evaluation.strengths.length > 0 && (
            <div className="space-y-1 pt-1">
              {res.summary_evaluation.strengths.map((s, i) => (
                <div key={i} className="text-xs text-emerald-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          )}
          {res.summary_evaluation.improvements.length > 0 && (
            <div className="space-y-1">
              {res.summary_evaluation.improvements.map((imp, i) => (
                <div key={i} className="text-xs text-amber-700 flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{imp}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 3. Technical Skills Analysis */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Code className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-sm text-slate-900">
                3. Technical Skills Analysis
              </h4>
            </div>
            <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700">
              {res.technical_skills_analysis.score}/100
            </span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {res.technical_skills_analysis.feedback}
          </p>
          {res.technical_skills_analysis.strengths.map((s, i) => (
            <div key={i} className="text-xs text-emerald-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{s}</span>
            </div>
          ))}
          {res.technical_skills_analysis.improvements.map((imp, i) => (
            <div key={i} className="text-xs text-amber-700 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{imp}</span>
            </div>
          ))}
        </div>

        {/* 4. Soft Skills Analysis */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <ThumbsUp className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-sm text-slate-900">
                4. Soft Skills Analysis
              </h4>
            </div>
            <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
              {res.soft_skills_analysis.score}/100
            </span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {res.soft_skills_analysis.feedback}
          </p>
          {res.soft_skills_analysis.strengths.map((s, i) => (
            <div key={i} className="text-xs text-emerald-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{s}</span>
            </div>
          ))}
          {res.soft_skills_analysis.improvements.map((imp, i) => (
            <div key={i} className="text-xs text-amber-700 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{imp}</span>
            </div>
          ))}
        </div>

        {/* 5. Grammar and Spelling Issues */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
                <Award className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-sm text-slate-900">
                5. Grammar & Sentence Structure
              </h4>
            </div>
            <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-rose-50 text-rose-700">
              {res.grammar_spelling_analysis.score}/100
            </span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {res.grammar_spelling_analysis.feedback}
          </p>
          {res.grammar_spelling_analysis.improvements.map((imp, i) => (
            <div key={i} className="text-xs text-amber-700 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>{imp}</span>
            </div>
          ))}
          {res.grammar_spelling_analysis.strengths.map((s, i) => (
            <div key={i} className="text-xs text-emerald-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{s}</span>
            </div>
          ))}
        </div>

      </div>

      {/* 6. Weaknesses & Missing Info & 7. Education/Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* 6. Weaknesses & Missing Information */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-sm text-slate-900">
              6. Weaknesses & Missing Information
            </h4>
          </div>
          <ul className="space-y-2">
            {res.weaknesses_and_missing.map((w, i) => (
              <li key={i} className="text-xs text-slate-700 bg-amber-50/60 border border-amber-100 p-2.5 rounded-xl flex items-start gap-2">
                <span className="text-amber-600 font-bold">•</span>
                <span>{w}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 7. Education & Project Presentation */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-sm text-slate-900">
                7. Education & Project Presentation
              </h4>
            </div>
            <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-purple-50 text-purple-700">
              {res.education_projects_analysis.score}/100
            </span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {res.education_projects_analysis.feedback}
          </p>
          {res.education_projects_analysis.strengths.map((s, i) => (
            <div key={i} className="text-xs text-emerald-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{s}</span>
            </div>
          ))}
          {res.education_projects_analysis.improvements.map((imp, i) => (
            <div key={i} className="text-xs text-amber-700 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{imp}</span>
            </div>
          ))}
        </div>

      </div>

      {/* 8. Suggestions for Improvement & Action Bar */}
      <div className="bg-navy-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400 bg-sky-500/20 px-2.5 py-1 rounded-md inline-block mb-1">
              Dimension 8: Action Plan
            </span>
            <h3 className="text-lg font-bold">
              Prioritized Recommendations for Improvement
            </h3>
          </div>
          <button
            onClick={() => setActivePage('improve')}
            className="px-5 py-2.5 rounded-xl font-bold text-xs bg-sky-500 hover:bg-sky-400 text-white shadow-md shadow-sky-500/25 transition-all flex items-center gap-2"
          >
            <span>Proceed to AI Resume Improvement</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {res.suggestions_for_improvement.map((sug, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-3.5 flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-sky-500/30 text-sky-300 flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                {i + 1}
              </span>
              <p className="text-xs text-slate-200 leading-relaxed">{sug}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
