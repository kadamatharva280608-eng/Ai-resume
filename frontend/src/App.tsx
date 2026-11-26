import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { ResumeProvider } from './context/ResumeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { UploadPage } from './pages/UploadPage';
import { AnalysisPage } from './pages/AnalysisPage';
import { ImprovementPage } from './pages/ImprovementPage';
import { BuilderPage } from './pages/BuilderPage';
import { DashboardPage } from './pages/DashboardPage';

export function AppContent() {
  const [activePage, setActivePage] = useState<string>('landing');

  // Listen to hash changes or allow direct navigation
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (['landing', 'auth', 'upload', 'analysis', 'improve', 'builder', 'dashboard'].includes(hash)) {
        setActivePage(hash);
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handlePageChange = (page: string) => {
    setActivePage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (activePage) {
      case 'auth':
        return <AuthPage setActivePage={handlePageChange} />;
      case 'upload':
        return <UploadPage setActivePage={handlePageChange} />;
      case 'analysis':
        return <AnalysisPage setActivePage={handlePageChange} />;
      case 'improve':
        return <ImprovementPage setActivePage={handlePageChange} />;
      case 'builder':
        return <BuilderPage setActivePage={handlePageChange} />;
      case 'dashboard':
        return <DashboardPage setActivePage={handlePageChange} />;
      case 'landing':
      default:
        return <LandingPage setActivePage={handlePageChange} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans selection:bg-sky-500 selection:text-white">
      <Navbar activePage={activePage} setActivePage={handlePageChange} />
      <main className="flex-1 animate-fade-in">
        {renderPage()}
      </main>
      <Footer setActivePage={handlePageChange} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ResumeProvider>
        <AppContent />
      </ResumeProvider>
    </AuthProvider>
  );
}
