import React, { useState } from 'react';
import { 
  FileText, Mail, Lock, User as UserIcon, 
  ArrowRight, Sparkles, CheckCircle2, ShieldCheck, Zap 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface AuthPageProps {
  setActivePage: (page: string) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ setActivePage }) => {
  const { login, register, demoLogin, user } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // If already logged in, show status
  if (user) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 bg-white border border-slate-200 rounded-2xl shadow-sm text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">You are already signed in</h2>
        <p className="text-xs text-slate-500">
          Signed in as <strong>{user.name}</strong> ({user.email})
        </p>
        <div className="pt-2 flex flex-col gap-2">
          <button
            onClick={() => setActivePage('dashboard')}
            className="w-full py-2.5 rounded-xl text-xs font-bold bg-sky-600 text-white hover:bg-sky-700 shadow-sm transition-colors"
          >
            Go to User Dashboard
          </button>
          <button
            onClick={() => setActivePage('upload')}
            className="w-full py-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
          >
            Upload Resume
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isLogin) {
        await login(email, password);
      } else {
        if (!name.trim()) {
          setError('Please enter your full name');
          setLoading(false);
          return;
        }
        await register(name, email, password);
      }
      setActivePage('dashboard');
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoClick = async (persona: string) => {
    setError('');
    setLoading(true);
    try {
      await demoLogin(persona);
      setActivePage('dashboard');
    } catch (err: any) {
      setError('Demo login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto my-10 sm:my-16 px-4">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-navy-900 to-navy-800 text-white p-6 sm:p-8 text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-sky-500 flex items-center justify-center mx-auto shadow-md shadow-sky-500/30">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-xl font-extrabold tracking-tight">
            {isLogin ? 'Welcome Back' : 'Create Your Account'}
          </h2>
          <p className="text-xs text-slate-300">
            {isLogin ? 'Sign in to access your saved resumes and analysis scores' : 'Start polishing your resume with Generative AI today'}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-2 p-1.5 bg-slate-100 border-b border-slate-200">
          <button
            onClick={() => { setIsLogin(true); setError(''); }}
            className={`py-2 rounded-xl text-xs font-bold transition-all ${
              isLogin 
                ? 'bg-white text-navy-900 shadow-xs' 
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => { setIsLogin(false); setError(''); }}
            className={`py-2 rounded-xl text-xs font-bold transition-all ${
              !isLogin 
                ? 'bg-white text-navy-900 shadow-xs' 
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Register
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
              {error}
            </div>
          )}

          {!isLogin && (
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <UserIcon className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl font-bold text-sm bg-sky-600 text-white hover:bg-sky-700 shadow-md shadow-sky-600/20 transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-70"
          >
            {loading ? (
              <span className="animate-pulse">Authenticating...</span>
            ) : (
              <>
                <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          {/* Quick Demo Login Option */}
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <div className="text-center text-[11px] font-bold uppercase tracking-wider text-slate-600">
              Or Try 1-Click Instant Demo Login
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleDemoClick('fresher')}
                className="p-2 text-left bg-amber-50/70 hover:bg-amber-100 border border-amber-200 rounded-xl transition-colors"
              >
                <div className="flex items-center gap-1.5 text-amber-900 font-bold text-xs">
                  <Zap className="w-3.5 h-3.5 text-amber-600" /> Alex (Fresher)
                </div>
                <div className="text-[10px] text-amber-700 mt-0.5">CS Student Profile</div>
              </button>
              <button
                type="button"
                onClick={() => handleDemoClick('developer')}
                className="p-2 text-left bg-sky-50/70 hover:bg-sky-100 border border-sky-200 rounded-xl transition-colors"
              >
                <div className="flex items-center gap-1.5 text-sky-900 font-bold text-xs">
                  <Sparkles className="w-3.5 h-3.5 text-sky-600" /> Sarah (Developer)
                </div>
                <div className="text-[10px] text-sky-700 mt-0.5">Full-Stack Profile</div>
              </button>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
};
