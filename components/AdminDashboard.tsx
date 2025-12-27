
import React, { useState } from 'react';
import { useApp } from '../App';
import { VideoProject } from '../types';

const AdminDashboard: React.FC<{ onLogout: () => void, onBackToSite: () => void }> = ({ onLogout, onBackToSite }) => {
  const { projects, setProjects, settings, setSettings } = useApp();
  const [tab, setTab] = useState<'projects' | 'settings'>('projects');
  const [editingProject, setEditingProject] = useState<VideoProject | null>(null);

  const addProject = () => {
    const newProject: VideoProject = {
      id: Math.random().toString(36).substr(2, 9),
      title: 'New Masterpiece',
      category: 'Short-form',
      thumbnail: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=800',
      videoUrl: '',
      retention: '0%',
      description: 'Explain the magic here...',
      dateCreated: Date.now()
    };
    setProjects([newProject, ...projects]);
  };

  const deleteProject = (id: string) => {
    if (confirm('Delete this project forever?')) {
      setProjects(projects.filter(p => p.id !== id));
    }
  };

  const updateProjectField = (id: string, field: keyof VideoProject, value: string) => {
    setProjects(projects.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  return (
    <div className="min-h-screen bg-zinc-950 pt-24 pb-12 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Studio Dashboard</h1>
            <p className="text-zinc-500">Welcome back, {settings.name}.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={onBackToSite} className="px-4 py-2 text-sm font-medium border border-white/10 rounded-lg hover:bg-white/5">View Live Site</button>
            <button onClick={onLogout} className="px-4 py-2 text-sm font-medium text-red-400 border border-red-500/20 rounded-lg hover:bg-red-500/10">Logout</button>
          </div>
        </div>

        <div className="flex gap-2 mb-8 border-b border-white/5">
          <button 
            onClick={() => setTab('projects')}
            className={`pb-4 px-2 text-sm font-medium transition-all ${tab === 'projects' ? 'text-white border-b-2 border-white' : 'text-zinc-500'}`}
          >
            Projects
          </button>
          <button 
            onClick={() => setTab('settings')}
            className={`pb-4 px-2 text-sm font-medium transition-all ${tab === 'settings' ? 'text-white border-b-2 border-white' : 'text-zinc-500'}`}
          >
            Site Settings
          </button>
        </div>

        {tab === 'projects' ? (
          <div className="space-y-6">
            <div className="flex justify-end">
              <button onClick={addProject} className="bg-white text-black px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
                <i className="fa-solid fa-plus"></i> New Project
              </button>
            </div>
            
            <div className="grid gap-4">
              {projects.map(project => (
                <div key={project.id} className="glass p-6 rounded-2xl flex flex-col md:flex-row gap-6 items-start">
                  <img src={project.thumbnail} className="w-48 aspect-video rounded-xl object-cover bg-zinc-900" alt="" />
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Title</label>
                      <input 
                        value={project.title} 
                        onChange={(e) => updateProjectField(project.id, 'title', e.target.value)}
                        className="apple-input w-full px-3 py-2 rounded-lg text-sm" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Video URL (Embed)</label>
                      <input 
                        value={project.videoUrl} 
                        onChange={(e) => updateProjectField(project.id, 'videoUrl', e.target.value)}
                        className="apple-input w-full px-3 py-2 rounded-lg text-sm" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Category</label>
                      <select 
                         value={project.category}
                         onChange={(e) => updateProjectField(project.id, 'category', e.target.value)}
                         className="apple-input w-full px-3 py-2 rounded-lg text-sm appearance-none"
                      >
                        <option>Short-form</option>
                        <option>Long-form</option>
                        <option>Ad</option>
                      </select>
                    </div>
                  </div>
                  <button onClick={() => deleteProject(project.id)} className="text-zinc-600 hover:text-red-500 p-2">
                    <i className="fa-solid fa-trash-can"></i>
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-2xl space-y-8 glass p-8 rounded-3xl">
            <div className="space-y-4">
              <h3 className="text-lg font-bold">General Information</h3>
              <div className="grid gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-zinc-400">Portfolio Name</label>
                  <input 
                    value={settings.name} 
                    onChange={(e) => setSettings({...settings, name: e.target.value})}
                    className="apple-input w-full px-4 py-3 rounded-xl" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-zinc-400">Hero Title</label>
                  <input 
                    value={settings.heroTitle} 
                    onChange={(e) => setSettings({...settings, heroTitle: e.target.value})}
                    className="apple-input w-full px-4 py-3 rounded-xl" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-zinc-400">Hero Subtitle</label>
                  <textarea 
                    value={settings.heroSubtitle} 
                    onChange={(e) => setSettings({...settings, heroSubtitle: e.target.value})}
                    className="apple-input w-full px-4 py-3 rounded-xl h-24" 
                  />
                </div>
              </div>
            </div>
            <button onClick={() => alert('Settings Saved to Browser Storage!')} className="btn-primary w-full py-4 rounded-xl font-bold">Save All Changes</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
