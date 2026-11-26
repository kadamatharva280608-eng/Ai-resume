import React from 'react';
import { 
  Sparkles, ArrowRight, UploadCloud, CheckCircle2, 
  BarChart3, Wand2, LayoutTemplate, ShieldCheck, 
  FileCheck, Users, Zap, Award, Star, Compass
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface LandingPageProps {
  setActivePage: (page: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ setActivePage }) => {
  const { user, demoLogin } = useAuth();

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-10 sm:pt-16 pb-12">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-sky-100/60 via-brand-50/40 to-transparent pointer-events-none -z-10 rounded-full blur-3xl opacity-80" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-sky-800 text-xs font-bold tracking-wide shadow-xs animate-fade-in">
            <Sparkles className="w-4 h-4 text-sky-600" />
            <span>Generative AI-Powered Resume Assistant for 2025</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl font-extrabold text-navy-900 tracking-tight leading-[1.12]">
            Build a Resume That <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-sky-600 via-brand-500 to-navy-800 bg-clip-text text-transparent">
              Gets Noticed.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-normal">
            Harness the power of Generative AI to diagnose weaknesses, match job descriptions, rewrite impactful bullet points using proven action verbs, and export beautiful ATS-ready resumes in PDF and DOCX formats.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
            <button
              onClick={() => setActivePage('upload')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-bold text-sm bg-sky-600 text-white hover:bg-sky-700 shadow-lg shadow-sky-600/25 hover:shadow-sky-600/35 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
            >
              <UploadCloud className="w-4 h-4" />
              Upload Resume
            </button>

            <button
              onClick={() => setActivePage('builder')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-sm bg-white text-navy-900 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 shadow-sm transition-all flex items-center justify-center gap-2"
            >
              <span>Explore Builder</span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </button>

            {!user && (
              <button
                onClick={() => demoLogin('fresher')}
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl font-bold text-xs bg-amber-50 text-amber-900 border border-amber-200/80 hover:bg-amber-100 transition-all flex items-center justify-center gap-1.5"
                title="Login immediately with a sample candidate account"
              >
                <Zap className="w-3.5 h-3.5 text-amber-600" />
                <span>1-Click Demo Login</span>
              </button>
            )}
          </div>

          {/* Social Proof Stats */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-xs font-medium text-slate-500 border-t border-slate-200/60 max-w-3xl mx-auto">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>3.4x More Recruiter Callbacks</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>No Hallucinated Credentials</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>PDF & DOCX Export Ready</span>
            </div>
          </div>

        </div>

        {/* Hero Graphic Showcase */}
        <div className="max-w-5xl mx-auto mt-12 px-4 sm:px-6">
          <div className="bg-gradient-to-b from-navy-900 to-navy-800 p-3 sm:p-5 rounded-2xl shadow-2xl border border-navy-700/60">
            <div className="bg-slate-900/50 rounded-xl p-4 sm:p-6 border border-white/10 backdrop-blur-sm">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-6 text-white">
                
                {/* Left Mini Card */}
                <div className="space-y-3 max-w-sm text-left">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-sky-500/20 text-sky-400 text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5" /> AI Diagnostic Preview
                  </div>
                  <h3 className="text-xl font-bold">Comprehensive 9-Point Analysis</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Evaluates summary strengths, tech stack depth, soft skill integration, active voice, and exact target job keyword matches.
                  </p>
                  <div className="flex items-center gap-3 pt-1">
                    <button
                      onClick={() => setActivePage('analysis')}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-sky-500 hover:bg-sky-400 text-white transition-colors flex items-center gap-1.5"
                    >
                      View Live Score <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Right Interactive Metric Pillows */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full lg:w-auto">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                    <div className="text-2xl font-black text-emerald-400">84/100</div>
                    <div className="text-[11px] text-slate-300 font-medium">Est. Quality Score</div>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                    <div className="text-2xl font-black text-sky-400">92%</div>
                    <div className="text-[11px] text-slate-300 font-medium">Keyword Match</div>
                  </div>
                  <div className="col-span-2 sm:col-span-1 bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                    <div className="text-2xl font-black text-amber-400">3</div>
                    <div className="text-[11px] text-slate-300 font-medium">Pro Templates</div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

      </section>

      {/* How It Works Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
            Simple 4-Step Process
          </span>
          <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight">
            How AI Resume Pro Works
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto">
            From rough draft to polished executive resume in less than two minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            {
              step: '01',
              title: 'Upload Resume',
              desc: 'Drag & drop your existing PDF or DOCX resume (up to 5 MB), or choose one of our pre-built samples.',
              icon: UploadCloud,
              action: () => setActivePage('upload')
            },
            {
              step: '02',
              title: 'AI Diagnostics',
              desc: 'Receive an estimated quality score, keyword gaps, grammar checks, and target job alignment.',
              icon: BarChart3,
              action: () => setActivePage('analysis')
            },
            {
              step: '03',
              title: 'Instant AI Rewrite',
              desc: 'Rewrite bullet points with strong action verbs (STAR method) without inventing fake qualifications.',
              icon: Wand2,
              action: () => setActivePage('improve')
            },
            {
              step: '04',
              title: 'Format & Download',
              desc: 'Switch between Modern, Minimal, and Executive templates. Download instantly as PDF or DOCX.',
              icon: LayoutTemplate,
              action: () => setActivePage('builder')
            }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                onClick={item.action}
                className="group relative bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs hover:shadow-md hover:border-sky-300 transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-slate-400 group-hover:text-sky-600 transition-colors">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center group-hover:bg-sky-600 group-hover:text-white transition-colors shadow-xs">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="font-bold text-base text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1 text-xs font-bold text-sky-600 group-hover:gap-2 transition-all">
                  <span>Try step</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Core Features Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
            Engineered For Impact
          </span>
          <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight">
            Features Tailored for Modern Job Seekers
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto">
            Everything you need to transform an uninspired resume into an interview magnet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Estimated Quality Score (0-100)",
              desc: "A transparent benchmark scoring summary strength, tech skills, soft skills, grammar, and project depth.",
              icon: Award,
              badge: "Diagnostics"
            },
            {
              title: "Target Job Keyword Match",
              desc: "Paste your dream job description to identify matched and missing keywords with exact density metrics.",
              icon: Compass,
              badge: "ATS Matching"
            },
            {
              title: "STAR-Method Bullet Rewriting",
              desc: "Rewrites project and work bullets with power verbs (Spearheaded, Architected) and measurable impact.",
              icon: Wand2,
              badge: "AI Rewriter"
            },
            {
              title: "3 Professional SaaS Templates",
              desc: "Modern Professional, Minimal Clean, and Corporate Executive designs designed for high readability.",
              icon: LayoutTemplate,
              badge: "Styling"
            },
            {
              title: "Strict No-Hallucination Guardrail",
              desc: "Engineered never to invent qualifications, degrees, companies, or credentials you didn't earn.",
              icon: ShieldCheck,
              badge: "Ethics & Integrity"
            },
            {
              title: "Dual PDF & DOCX Export",
              desc: "Download clean, vector-crisp PDFs and fully editable Microsoft Word DOCX files with zero distortion.",
              icon: FileCheck,
              badge: "Export"
            }
          ].map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div 
                key={idx}
                className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs hover:shadow-md transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-navy-800 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-sky-600" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-100">
                    {feat.badge}
                  </span>
                </div>
                <h3 className="font-bold text-slate-900 text-sm">
                  {feat.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-slate-100/70 py-14 border-y border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-10">
            <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight">
              Built for Every Stage of Your Career
            </h2>
            <p className="text-sm text-slate-600 max-w-xl mx-auto">
              Whether you are applying for your first internship or senior executive role.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-xs border border-slate-200 space-y-3">
              <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center font-black text-sm">
                🎓
              </div>
              <h3 className="font-bold text-slate-900 text-base">Students & Freshers</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Highlight coursework, academic projects, coding clubs, and technical foundations even when you have limited formal work experience.
              </p>
              <ul className="text-xs text-slate-500 space-y-1.5 pt-2">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Capstone project structuring</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Entry-level keyword optimization</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-xs border border-slate-200 space-y-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-black text-sm">
                💼
              </div>
              <h3 className="font-bold text-slate-900 text-base">Software & Tech Specialists</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Properly categorize programming languages, microservice frameworks, cloud tools, CI/CD, and highlight quantifiable performance gains.
              </p>
              <ul className="text-xs text-slate-500 space-y-1.5 pt-2">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Stack badges & GitHub verification</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Architectural impact phrasing</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-xs border border-slate-200 space-y-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-sm">
                🚀
              </div>
              <h3 className="font-bold text-slate-900 text-base">Career Transitioners</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Translate transferable skills from past roles into terminology that directly matches modern job specifications and recruiter filters.
              </p>
              <ul className="text-xs text-slate-500 space-y-1.5 pt-2">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Transferable soft skill evidence</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Target role keyword alignment</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-navy-900 via-navy-800 to-sky-700 rounded-3xl p-8 sm:p-12 text-center text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Ready to land your dream interview?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Upload your resume now to get comprehensive diagnostic scores, instant rewrites, and professional formatting in under 60 seconds.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => setActivePage('upload')}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm bg-sky-500 text-white hover:bg-sky-400 shadow-lg shadow-sky-500/30 transition-all flex items-center justify-center gap-2"
              >
                <UploadCloud className="w-4 h-4" />
                Upload Resume Now
              </button>
              <button
                onClick={() => setActivePage('builder')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-sm bg-white/10 text-white hover:bg-white/20 border border-white/20 transition-all"
              >
                Preview Templates
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
