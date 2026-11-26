import React, { useState } from 'react';
import { 
  FileText, Sparkles, UploadCloud, BarChart3, 
  Wand2, LayoutTemplate, User as UserIcon, LogOut, 
  KeyRound, Menu, X, ChevronRight, Zap
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ApiKeyModal } from './ApiKeyModal';
import { getOpenAiKey } from '../services/api';

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePage, setActivePage }) => {
  const { user, logout, demoLogin } = useAuth();
  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const hasOpenAiKey = !!getOpenAiKey();

  const navLinks = [
    { id: 'landing', label: 'Home', icon: FileText },
    { id: 'upload', label: 'Upload', icon: UploadCloud },
    { id: 'analysis', label: 'Analysis', icon: BarChart3 },
    { id: 'improve', label: 'AI Rewrite', icon: Wand2 },
    { id: 'builder', label: 'Resume Builder', icon: LayoutTemplate },
    { id: 'dashboard', label: 'Dashboard', icon: UserIcon },
  ];

  const handleNavClick = (pageId: string) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo */}
            <div 
              onClick={() => handleNavClick('landing')}
              className="flex items-center gap-2.5 cursor-pointer group select-none"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-navy-900 via-navy-800 to-sky-600 flex items-center justify-center text-white shadow-md shadow-sky-600/15 group-hover:scale-105 transition-transform">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-lg tracking-tight text-navy-900 group-hover:text-sky-600 transition-colors">
                    AI Resume
                  </span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-sky-100 text-sky-700">
                    Pro
                  </span>
                </div>
                <span className="text-[10px] text-slate-600 font-semibold tracking-wide">
                  Smart Career Assistant
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1 lg:space-x-1.5">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activePage === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-sky-50 text-sky-700 shadow-xs border border-sky-200/60'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-sky-600' : 'text-slate-400'}`} />
                    {link.label}
                  </button>
                );
              })}
            </div>

            {/* Right Action Area */}
            <div className="hidden sm:flex items-center gap-2.5">
              {/* AI Key Status Button */}
              <button
                onClick={() => setIsKeyModalOpen(true)}
                title="Configure AI Engine / OpenAI API Key"
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  hasOpenAiKey
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Sparkles className={`w-3.5 h-3.5 ${hasOpenAiKey ? 'text-emerald-500' : 'text-sky-500'}`} />
                <span className="hidden lg:inline">{hasOpenAiKey ? 'OpenAI Live' : 'AI Engine'}</span>
              </button>

              {/* User Account Area */}
              {user ? (
                <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                  <button
                    onClick={() => handleNavClick('dashboard')}
                    className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-slate-100 text-left transition-colors"
                  >
                    <div className="w-7 h-7 rounded-full bg-navy-800 text-white flex items-center justify-center text-xs font-bold uppercase shadow-xs">
                      {user.name ? user.name[0] : 'U'}
                    </div>
                    <div className="hidden xl:flex flex-col text-left leading-tight">
                      <span className="text-xs font-bold text-slate-800 truncate max-w-[110px]">{user.name}</span>
                      <span className="text-[10px] text-slate-600 truncate max-w-[110px]">{user.email}</span>
                    </div>
                  </button>
                  <button
                    onClick={logout}
                    title="Log Out"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                  <button
                    onClick={() => demoLogin('fresher')}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 transition-colors"
                    title="1-Click Instant Demo Login as Alex Morgan (Fresher)"
                  >
                    <Zap className="w-3.5 h-3.5 text-amber-600" />
                    <span>Demo User</span>
                  </button>
                  <button
                    onClick={() => handleNavClick('auth')}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-navy-900 text-white hover:bg-navy-800 shadow-sm transition-all"
                  >
                    Sign In
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Hamburger */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={() => setIsKeyModalOpen(true)}
                className="p-1.5 text-slate-600 hover:text-sky-600 rounded-lg hover:bg-slate-100"
              >
                <Sparkles className="w-4 h-4 text-sky-500" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-4 space-y-1 shadow-lg animate-fade-in">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-sky-50 text-sky-700'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-sky-600' : 'text-slate-400'}`} />
                    {link.label}
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300" />
                </button>
              );
            })}

            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              {user ? (
                <div className="flex items-center justify-between p-2 bg-slate-50 rounded-xl">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-navy-800 text-white flex items-center justify-center font-bold text-xs">
                      {user.name[0]}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800">{user.name}</div>
                      <div className="text-[10px] text-slate-600">{user.email}</div>
                    </div>
                  </div>
                  <button
                    onClick={logout}
                    className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg text-xs font-semibold"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => { demoLogin('fresher'); setMobileMenuOpen(false); }}
                    className="py-2 text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 rounded-lg text-center"
                  >
                    ⚡ Demo Login
                  </button>
                  <button
                    onClick={() => handleNavClick('auth')}
                    className="py-2 text-xs font-bold bg-navy-900 text-white rounded-lg text-center"
                  >
                    Sign In
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* AI Key Modal */}
      <ApiKeyModal isOpen={isKeyModalOpen} onClose={() => setIsKeyModalOpen(false)} />
    </>
  );
};
