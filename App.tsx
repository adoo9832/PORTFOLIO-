
import React, { useState, useEffect, createContext, useContext } from 'react';
import { VideoProject, SiteSettings } from './types';
import Hero from './components/Hero';
import VideoGrid from './components/VideoGrid';
import Services from './components/Services';
import Contact from './components/Contact';
import ChatBot from './components/ChatBot';
import AdminDashboard from './components/AdminDashboard';
import Login from './components/Login';

// --- INITIAL DATA ---
const DEFAULT_PROJECTS: VideoProject[] = [
  {
    id: '1',
    title: 'Cinematic Travel Reel',
    category: 'Short-form',
    thumbnail: 'https://images.unsplash.com/photo-1492691523567-6170c8195280?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    retention: '85%',
    description: 'A vibrant showcase of travel moments with high-energy pacing.',
    dateCreated: Date.now()
  }
];

const DEFAULT_SETTINGS: SiteSettings = {
  name: 'Ohayo BX',
  heroTitle: 'Crafting Stories That Stick.',
  heroSubtitle: 'High-Retention Video Editing for World-Class Creators.',
  email: 'hello@ohayobx.com',
  socials: { twitter: '', youtube: '', instagram: '' }
};

// --- CONTEXTS ---
const AppContext = createContext<{
  projects: VideoProject[];
  settings: SiteSettings;
  setProjects: React.Dispatch<React.SetStateAction<VideoProject[]>>;
  setSettings: React.Dispatch<React.SetStateAction<SiteSettings>>;
} | null>(null);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'login' | 'dashboard'>('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  // Data State
  const [projects, setProjects] = useState<VideoProject[]>(() => {
    const saved = localStorage.getItem('bx_projects');
    return saved ? JSON.parse(saved) : DEFAULT_PROJECTS;
  });
  
  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('bx_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  // Sync with LocalStorage (Our mock DB)
  useEffect(() => {
    localStorage.setItem('bx_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('bx_settings', JSON.stringify(settings));
  }, [settings]);

  // Auth check
  useEffect(() => {
    const token = localStorage.getItem('bx_auth');
    if (token) setIsLoggedIn(true);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('bx_auth');
    setIsLoggedIn(false);
    setView('home');
  };

  return (
    <AppContext.Provider value={{ projects, settings, setProjects, setSettings }}>
      <div className="min-h-screen bg-black text-white selection:bg-violet-500 selection:text-white">
        
        {/* Simple Router */}
        {view === 'home' && (
          <>
            <nav className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-center bg-black/50 backdrop-blur-md border-b border-white/5">
              <div className="text-xl font-bold tracking-tighter">{settings.name}</div>
              <div className="flex gap-8 items-center text-sm font-medium text-zinc-400">
                <button onClick={() => setView('login')} className="hover:text-white">Admin</button>
                <button className="bg-white text-black px-5 py-2 rounded-full font-bold hover:bg-zinc-200 transition-all">Work with me</button>
              </div>
            </nav>
            <Hero />
            <VideoGrid />
            <Services />
            <Contact />
            <ChatBot />
          </>
        )}

        {view === 'login' && (
          <Login onLogin={() => { setIsLoggedIn(true); setView('dashboard'); }} onCancel={() => setView('home')} />
        )}

        {view === 'dashboard' && (
          <AdminDashboard onLogout={handleLogout} onBackToSite={() => setView('home')} />
        )}

      </div>
    </AppContext.Provider>
  );
};

export default App;
