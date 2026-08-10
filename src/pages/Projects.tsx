import React, { useState } from 'react';
import { projectsData } from '../data/projectsData';
import type { ProjectItem } from '../data/projectsData';
import { CaseStudyModal } from '../components/CaseStudyModal';
import { MapPin, ArrowRight, Sparkles, Filter } from 'lucide-react';

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories = ['All', 'Residential', 'Commercial', 'Industrial', 'Rooftop', 'Ground-Mounted'];

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === activeCategory);

  return (
    <div className="space-y-12 pb-16 bg-white">
      
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 text-amber-400 border border-slate-700 rounded-full text-xs font-bold font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            ENGINEERING PORTFOLIO & CASE STUDIES
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight">
            Commissioned Solar Projects
          </h1>
          <p className="text-slate-300 text-base max-w-2xl">
            Explore verified case studies detailing capacity, system architecture, engineering challenges, installation timelines, and financial ROI.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">
            <Filter className="w-4 h-4 text-[#0077C8]" />
            <span>Filter Portfolio:</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                  activeCategory === cat
                    ? 'bg-[#0077C8] text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div 
              key={project.id} 
              onClick={() => setSelectedProject(project)}
              className="card-engineering rounded-2xl overflow-hidden cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="h-56 overflow-hidden relative">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="bg-slate-900/90 text-amber-400 text-[10px] font-extrabold font-mono px-2.5 py-1 rounded">
                      {project.capacity}
                    </span>
                    <span className="bg-sky-600 text-white text-[10px] font-bold font-mono px-2.5 py-1 rounded">
                      {project.category}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="text-xs font-mono flex items-center gap-1 text-slate-300">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      <span>{project.location}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="text-xl font-bold text-slate-900 font-heading group-hover:text-[#0077C8] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2">
                    {project.caseStudy.challenge}
                  </p>

                  <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 text-xs font-mono">
                    <div className="bg-slate-50 p-2 rounded">
                      <span className="text-slate-400 block text-[9px]">ANNUAL SAVINGS</span>
                      <span className="font-extrabold text-[#0077C8]">{project.annualSavings}</span>
                    </div>
                    <div className="bg-slate-50 p-2 rounded">
                      <span className="text-slate-400 block text-[9px]">CO₂ OFFSET</span>
                      <span className="font-extrabold text-emerald-600">{project.co2Reduction}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-900 group-hover:text-[#0077C8]">
                <span>Read Full Case Study</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Case Study Modal */}
      <CaseStudyModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />

    </div>
  );
};
