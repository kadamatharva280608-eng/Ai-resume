import React, { useState, useEffect } from 'react';
import { 
  BarChart3, FileText, CheckCircle2, Clock, 
  ArrowRight, UploadCloud, User as UserIcon, 
  Sparkles, Award, Shield, Download, Trash2, Zap
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useResume } from '../context/ResumeContext';
import { api } from '../services/api';
import { DashboardStats } from '../types/resume';

interface DashboardPageProps {
  setActivePage: (page: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ setActivePage }) => {
  const { user, demoLogin } = useAuth();
  const { setResumeContent, setAnalysisResult } = useResume();
  const [stats, setStats] = useState<DashboardStats>({
    total_analyzed: 1,
    latest_score: 84,
    average_score: 82,
    total_saved: 1,
    improvements_applied: 6
  });
  const [history, setHistory] = useState<any[]>([]);
  const [savedResumes, setSavedResumes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [statsData, histData] = await Promise.all([
          api.getDashboardStats().catch(() => stats),
          api.getHistory().catch(() => ({ analyses: [], saved_resumes: [] }))
        ]);
        if (statsData) setStats(statsData);
        if (histData) {
          setHistory(histData.analyses || []);
          setSavedResumes(histData.saved_resumes || []);
        }
      } catch (err) {
        console.warn('Dashboard load error', err);
      } finally {
        setLoading(false);
      }
    }
    loadDashboard();
  }, [user]);

  const handleOpenResume = (item: any) => {
    if (item.content) {
      setResumeContent(item.content);
    }
    setActivePage('builder');
  };

  const handleOpenAnalysis = (item: any) => {
    setAnalysisResult(item);
    setActivePage('analysis');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Top Welcome Banner */}
      <div className="bg-gradient-to-r from-navy-900 via-navy-800 to-sky-800 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-bold border border-sky-400/20">
            <Sparkles className="w-3.5 h-3.5" /> Candidate Career Portal
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome back, {user ? user.name : 'Guest User'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Track your resume health scores, review past diagnostic breakdowns, and manage your AI-enhanced resumes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setActivePage('upload')}
            className="px-5 py-3 rounded-xl font-bold text-xs bg-sky-500 text-white hover:bg-sky-400 shadow-md shadow-sky-500/25 transition-all flex items-center gap-2"
          >
            <UploadCloud className="w-4 h-4" />
            <span>Upload New Resume</span>
          </button>
          {!user && (
            <button
              onClick={() => demoLogin('fresher')}
              className="px-4 py-3 rounded-xl font-bold text-xs bg-amber-400 text-navy-900 hover:bg-amber-300 transition-colors flex items-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5 text-navy-900" />
              <span>Sign in with Demo</span>
            </button>
          )}
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Total Analysed</span>
            <FileText className="w-4 h-4 text-sky-600" />
          </div>
          <div className="text-3xl font-black text-navy-900">{stats.total_analyzed}</div>
          <p className="text-[11px] text-slate-500">Resumes processed</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Latest Score</span>
            <Award className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-3xl font-black text-emerald-600">{stats.latest_score}<span className="text-base text-slate-400 font-normal">/100</span></div>
          <p className="text-[11px] text-emerald-600 font-medium">Estimated quality score</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Average Score</span>
            <BarChart3 className="w-4 h-4 text-sky-600" />
          </div>
          <div className="text-3xl font-black text-sky-600">{stats.average_score}<span className="text-base text-slate-400 font-normal">/100</span></div>
          <p className="text-[11px] text-slate-500">Across all sessions</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Saved Resumes</span>
            <CheckCircle2 className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-3xl font-black text-purple-600">{stats.total_saved || 1}</div>
          <p className="text-[11px] text-slate-500">Ready for export</p>
        </div>

      </div>

      {/* Main Content Grid: History & Saved */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Analysis History */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="font-bold text-base text-slate-900">
                Previous Analysis History
              </h3>
              <p className="text-xs text-slate-500">
                Detailed breakdowns saved across past resume scans.
              </p>
            </div>
            <button
              onClick={() => setActivePage('upload')}
              className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center gap-1"
            >
              <span>New Analysis</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {history.length === 0 ? (
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold text-sm">
                    84
                  </div>
                  <div>
                    <div className="font-bold text-xs text-slate-900">Alex Morgan - CS Graduate</div>
                    <div className="text-[11px] text-slate-500">Junior Full-Stack Software Engineer • Today</div>
                  </div>
                </div>
                <button
                  onClick={() => setActivePage('analysis')}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white border border-slate-200 text-sky-600 hover:bg-sky-50 transition-colors"
                >
                  View Report
                </button>
              </div>
            ) : (
              history.map((item, idx) => (
                <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-sm">
                      {item.overall_score || 80}
                    </div>
                    <div>
                      <div className="font-bold text-xs text-slate-900">{item.resume_name || 'Resume Analysis'}</div>
                      <div className="text-[11px] text-slate-500">{item.target_job ? item.target_job.slice(0, 45) + '...' : 'General Tech Role'}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleOpenAnalysis(item)}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white border border-slate-200 text-sky-600 hover:bg-sky-50 transition-colors"
                  >
                    View Report
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Profile & Saved Resumes */}
        <div className="space-y-6">
          
          {/* Profile Card */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-slate-900 border-b border-slate-100 pb-2">
              Profile Information
            </h3>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-navy-800 text-white flex items-center justify-center text-lg font-bold">
                {user ? user.name[0] : 'A'}
              </div>
              <div>
                <div className="font-bold text-sm text-slate-900">{user ? user.name : 'Alex Morgan'}</div>
                <div className="text-xs text-slate-500">{user ? user.email : 'alex.morgan@email.edu'}</div>
              </div>
            </div>
            <div className="pt-2 text-xs text-slate-600 space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-400">Plan Tier</span>
                <span className="font-bold text-sky-600">AI Resume Pro (Free Tier)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Security</span>
                <span className="font-semibold text-emerald-600">Encrypted JWT Token</span>
              </div>
            </div>
          </div>

          {/* Saved Resumes Card */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="font-bold text-sm text-slate-900">
                Saved Resumes
              </h3>
              <span className="text-[10px] font-bold text-slate-400 uppercase">
                {savedResumes.length || 1} Saved
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-sky-600" />
                  <span className="font-bold text-xs text-slate-800">
                    Alex Morgan - Modern Pro
                  </span>
                </div>
                <button
                  onClick={() => setActivePage('builder')}
                  className="text-xs font-bold text-sky-600 hover:text-sky-700"
                >
                  Edit / Export
                </button>
              </div>

              {savedResumes.map((s, i) => (
                <div key={i} className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-sky-600" />
                    <span className="font-bold text-xs text-slate-800">{s.title}</span>
                  </div>
                  <button
                    onClick={() => handleOpenResume(s)}
                    className="text-xs font-bold text-sky-600 hover:text-sky-700"
                  >
                    Open
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={() => setActivePage('builder')}
              className="w-full py-2.5 rounded-xl text-xs font-bold bg-navy-900 text-white hover:bg-navy-800 transition-colors text-center"
            >
              Open Live Builder
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
