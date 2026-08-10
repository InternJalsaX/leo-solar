import React from 'react';
import type { ProjectItem } from '../data/projectsData';
import { X, MapPin, Zap, Calendar, ShieldCheck, CheckCircle2, Building } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="bg-white rounded-2xl border border-slate-200 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
        
        {/* Top Header Banner */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-900">
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/90 hover:bg-white text-slate-800 p-2 rounded-full shadow-md focus:outline-none transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Title and Badges overlay */}
          <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
            <div className="flex flex-wrap gap-2">
              <span className="bg-[#0077C8] text-white text-[11px] font-extrabold uppercase px-3 py-1 rounded-full tracking-wider font-mono">
                {project.category} CASE STUDY
              </span>
              <span className="bg-slate-800/90 text-amber-400 border border-slate-700 text-[11px] font-bold px-3 py-1 rounded-full font-mono flex items-center gap-1">
                <Zap className="w-3.5 h-3.5" />
                {project.capacity}
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-white">
              {project.title}
            </h2>
            <div className="flex items-center gap-4 text-xs text-slate-300 font-mono">
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-amber-400" /> {project.location}</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Building className="w-3.5 h-3.5 text-sky-400" /> {project.clientName}</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-emerald-400" /> {project.completionYear}</span>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Key Metric Highlights Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div>
              <span className="text-[10px] font-mono text-slate-400 uppercase block">ANNUAL GENERATION</span>
              <span className="text-base font-black text-slate-900 font-heading">{project.caseStudy.results.annualGeneration}</span>
            </div>
            <div>
              <span className="text-[10px] font-mono text-slate-400 uppercase block">FINANCIAL SAVINGS</span>
              <span className="text-base font-black text-[#0077C8] font-heading">{project.annualSavings}</span>
            </div>
            <div>
              <span className="text-[10px] font-mono text-slate-400 uppercase block">PAYBACK PERIOD</span>
              <span className="text-base font-black text-emerald-600 font-heading">{project.caseStudy.results.paybackPeriod}</span>
            </div>
            <div>
              <span className="text-[10px] font-mono text-slate-400 uppercase block">VERIFIED PR RATIO</span>
              <span className="text-base font-black text-amber-600 font-heading">{project.caseStudy.results.prRatio}</span>
            </div>
          </div>

          {/* Case Study Lifecycle Details */}
          <div className="space-y-6">
            
            {/* 01 Challenge */}
            <div className="border-l-4 border-amber-500 pl-4 space-y-1">
              <span className="text-xs font-bold text-amber-600 uppercase tracking-widest font-mono">
                01 — THE ENGINEERING CHALLENGE
              </span>
              <p className="text-sm text-slate-700 leading-relaxed font-medium">
                {project.caseStudy.challenge}
              </p>
            </div>

            {/* 02 Solution */}
            <div className="border-l-4 border-[#0077C8] pl-4 space-y-1">
              <span className="text-xs font-bold text-[#0077C8] uppercase tracking-widest font-mono">
                02 — THE LEO SOLAR SOLUTION
              </span>
              <p className="text-sm text-slate-700 leading-relaxed font-medium">
                {project.caseStudy.solution}
              </p>
            </div>

            {/* 03 Technical & Structural Engineering */}
            <div className="bg-slate-900 text-white rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                <h4 className="text-sm font-extrabold font-heading text-white uppercase tracking-wider">
                  03 — ENGINEERING & HARDWARE SPECIFICATIONS
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {project.caseStudy.engineering.map((spec, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 04 Installation & Results */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="bg-sky-50/70 border border-sky-200 p-5 rounded-xl">
                <span className="text-xs font-bold text-[#0077C8] uppercase tracking-wider font-mono block mb-1">
                  INSTALLATION TIMELINE
                </span>
                <span className="text-base font-extrabold text-slate-900">
                  {project.caseStudy.installationTimeline}
                </span>
              </div>

              <div className="bg-emerald-50/70 border border-emerald-200 p-5 rounded-xl">
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider font-mono block mb-1">
                  MEASURABLE FINANCIAL IRR
                </span>
                <span className="text-base font-extrabold text-slate-900">
                  {project.caseStudy.results.financialROI}
                </span>
              </div>
            </div>

          </div>

          {/* Footer Actions */}
          <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-slate-500 font-mono">
              Project verified by LEO Solar Quality Control Division
            </span>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="w-1/2 sm:w-auto px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors"
              >
                Close Case Study
              </button>
              <Link
                to="/request-quote"
                className="w-1/2 sm:w-auto px-5 py-2.5 bg-[#0077C8] hover:bg-[#005FA3] text-white text-xs font-extrabold rounded-lg shadow-sm transition-all text-center uppercase tracking-wider"
              >
                Quote Similar Project
              </Link>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
