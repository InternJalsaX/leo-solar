import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { solutionsData } from '../data/solutionsData';
import { 
  CheckCircle2, 
  ArrowRight, 
  Zap, 
  Home as HomeIcon, 
  Building2, 
  Factory, 
  SunMedium, 
  ShieldCheck,
  Send,
  Sparkles
} from 'lucide-react';

export const Solutions: React.FC = () => {
  const location = useLocation();
  const [selectedSolutionId, setSelectedSolutionId] = useState('residential');

  useEffect(() => {
    if (location.hash) {
      const hashId = location.hash.replace('#', '');
      if (solutionsData.some(s => s.id === hashId)) {
        setSelectedSolutionId(hashId);
        const element = document.getElementById(hashId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  }, [location.hash]);

  const activeSolution = solutionsData.find(s => s.id === selectedSolutionId) || solutionsData[0];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Home': return <HomeIcon className="w-5 h-5" />;
      case 'Building2': return <Building2 className="w-5 h-5" />;
      case 'Factory': return <Factory className="w-5 h-5" />;
      case 'SunMedium': return <SunMedium className="w-5 h-5" />;
      case 'Zap': return <Zap className="w-5 h-5" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5" />;
      default: return <Zap className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-12 pb-16 bg-white">
      
      {/* Page Header Banner */}
      <section className="bg-slate-900 text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 text-amber-400 border border-slate-700 rounded-full text-xs font-bold font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            ENGINEERING CAPABILITIES & SERVICES
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight">
            Solar Infrastructure Solutions
          </h1>
          <p className="text-slate-300 text-base max-w-2xl">
            Custom engineered PV systems tailored for luxury homes, commercial towers, manufacturing facilities, warehouses, and ground utility farms.
          </p>
        </div>
      </section>

      {/* Solutions Selection Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {solutionsData.map((sol) => {
            const isSelected = sol.id === selectedSolutionId;
            return (
              <button
                key={sol.id}
                onClick={() => setSelectedSolutionId(sol.id)}
                className={`p-3.5 rounded-xl border text-left flex flex-col justify-between space-y-2 transition-all ${
                  isSelected 
                    ? 'bg-[#0077C8] border-[#0077C8] text-white shadow-lg ring-2 ring-[#0077C8]' 
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className={isSelected ? 'text-white' : 'text-[#0077C8]'}>
                  {getIcon(sol.iconName)}
                </div>
                <div>
                  <div className="text-xs font-extrabold font-heading">{sol.title}</div>
                  <div className={`text-[10px] font-mono ${isSelected ? 'text-sky-200' : 'text-slate-500'}`}>
                    {sol.capacityRange}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Detailed Solution View */}
      <section id={activeSolution.id} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Solution Details (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#0077C8] uppercase tracking-wider font-mono">
                {activeSolution.capacityRange} • {activeSolution.targetAudience}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
                {activeSolution.title}
              </h2>
              <p className="text-sm font-semibold text-[#0077C8]">
                {activeSolution.subtitle}
              </p>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed">
              {activeSolution.fullDesc}
            </p>

            {/* Key Benefits */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">
                ENGINEERING ADVANTAGES & FEATURES
              </h3>
              <div className="space-y-2">
                {activeSolution.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Specifications Grid */}
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-3">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">
                HARDWARE & SYSTEM SPECIFICATIONS
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {activeSolution.keySpecs.map((spec, i) => (
                  <div key={i} className="bg-white p-2.5 rounded-lg border border-slate-200">
                    <span className="text-slate-400 font-mono text-[10px] block">{spec.label}</span>
                    <span className="font-extrabold text-slate-900">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <Link
                to="/request-quote"
                className="px-6 py-3 bg-[#0077C8] hover:bg-[#005FA3] text-white text-xs font-extrabold rounded-lg shadow-sm transition-all text-center uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Request {activeSolution.title} Quote</span>
              </Link>
              <Link
                to="/calculator"
                className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg border border-slate-200 transition-colors text-center"
              >
                Calculate Potential ROI
              </Link>
            </div>

          </div>

          {/* Right Image & Case Study Teaser (5 cols) */}
          <div className="lg:col-span-5 bg-slate-900 text-white p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden border-t lg:border-t-0 lg:border-l border-slate-800">
            <div className="space-y-6">
              <div className="h-64 rounded-xl overflow-hidden border border-slate-700 shadow-md">
                <img 
                  src={activeSolution.image} 
                  alt={activeSolution.title}
                  className="w-full h-full object-cover" 
                />
              </div>

              <div className="bg-slate-800/90 border border-slate-700 rounded-xl p-5 space-y-3">
                <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest block">
                  VERIFIED CASE STUDY FEATURE
                </span>
                <div className="text-lg font-bold text-white font-heading">
                  {activeSolution.caseStudyTeaser.title}
                </div>
                <div className="flex justify-between text-xs text-slate-300 font-mono pt-2 border-t border-slate-700">
                  <span>Capacity: {activeSolution.caseStudyTeaser.capacity}</span>
                  <span>Location: {activeSolution.caseStudyTeaser.location}</span>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <Link
                to="/projects"
                className="flex items-center justify-between text-xs font-bold text-sky-400 hover:text-sky-300 font-mono"
              >
                <span>View Full Engineering Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* Overview Grid of All 6 Solutions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pt-6">
        <h2 className="text-2xl font-extrabold text-slate-900 font-heading">
          All 6 Engineering Solution Vertical Cards
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutionsData.map((sol) => (
            <div 
              key={sol.id} 
              onClick={() => setSelectedSolutionId(sol.id)}
              className={`card-engineering rounded-2xl p-6 cursor-pointer space-y-4 transition-all ${
                sol.id === selectedSolutionId ? 'ring-2 ring-[#0077C8]' : ''
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="p-3 bg-sky-50 text-[#0077C8] rounded-xl">
                  {getIcon(sol.iconName)}
                </div>
                <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-600 px-2.5 py-1 rounded">
                  {sol.capacityRange}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 font-heading">{sol.title}</h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{sol.shortDesc}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0077C8]">
                <span>Select Vertical</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
