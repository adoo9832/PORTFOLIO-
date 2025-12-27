
import React, { useState } from 'react';
import { useApp } from '../App';

const VideoGrid: React.FC = () => {
  const { projects } = useApp();
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Short-form', 'Long-form', 'Ad'];

  const filtered = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="work" className="py-32 px-8 max-w-[1400px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
        <div className="space-y-4">
          <h2 className="text-4xl font-bold tracking-tight">Selected Work</h2>
          <p className="text-zinc-500 max-w-md">Browse my latest edits across various niches and formats.</p>
        </div>
        
        <div className="flex gap-2 p-1 bg-zinc-900 rounded-xl">
          {filters.map(f => (
            <button 
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeFilter === f ? 'bg-zinc-800 text-white shadow-lg' : 'text-zinc-500 hover:text-white'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {filtered.map(project => (
          <div key={project.id} className="group cursor-pointer">
            <div className="aspect-video relative rounded-3xl overflow-hidden bg-zinc-900 border border-white/5 mb-6">
              <img 
                src={project.thumbnail} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                alt="" 
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-black text-xl shadow-2xl scale-90 group-hover:scale-100 transition-all duration-300">
                  <i className="fa-solid fa-play ml-1"></i>
                </div>
              </div>
              <div className="absolute top-6 right-6 px-4 py-2 bg-black/50 backdrop-blur-md rounded-full text-xs font-bold border border-white/10">
                {project.category}
              </div>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-2xl font-bold">{project.title}</h3>
              <p className="text-zinc-400 line-clamp-2">{project.description}</p>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="col-span-2 py-20 text-center glass rounded-3xl">
            <p className="text-zinc-500">No projects found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default VideoGrid;
