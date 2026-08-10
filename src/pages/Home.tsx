import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ShieldCheck, 
  Award, 
  CheckCircle2,
  Calculator,
  Send,
  Star,
  Activity,
  Layers
} from 'lucide-react';
import { solutionsData } from '../data/solutionsData';
import { projectsData } from '../data/projectsData';
import { statsData, clientLogos } from '../data/statsData';
import { SolarCalculatorWidget } from '../components/SolarCalculatorWidget';
import { CaseStudyModal } from '../components/CaseStudyModal';

export const Home: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  return (
    <div className="space-y-16 lg:space-y-24 pb-12 bg-white">
      
      {/* 1. MINIMAL HERO SECTION */}
      <section className="relative pt-8 pb-16 lg:pt-16 lg:pb-24 overflow-hidden bg-radial-glow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Copy (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-sky-50 text-[#0077C8] border border-sky-200/80 rounded-full text-xs font-bold font-mono">
                <ShieldCheck className="w-4 h-4 text-[#0077C8]" />
                <span>PRECISION ENGINEERING & SOLAR INFRASTRUCTURE</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 font-heading tracking-tight leading-[1.15]">
                High-Yield Solar Systems for <span className="text-[#0077C8]">Commercial, Industrial</span> & Luxury Infrastructure.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
                LEO Solar replaces utility tariff volatility with Tier-1 engineered rooftop and ground solar power plants. Built with structural safety, 25-year performance warranties, and 99.4% guaranteed plant uptime.
              </p>

              {/* Dual CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <Link
                  to="/request-quote"
                  className="flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0077C8] hover:bg-[#005FA3] text-white text-sm font-extrabold rounded-xl shadow-md transition-all transform hover:-translate-y-0.5 uppercase tracking-wider"
                >
                  <Send className="w-4 h-4" />
                  <span>Get a Free Quote</span>
                </Link>

                <Link
                  to="/calculator"
                  className="flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-sm font-bold rounded-xl border border-slate-200 transition-colors"
                >
                  <Calculator className="w-4 h-4 text-[#F5A623]" />
                  <span>Calculate Your Solar</span>
                </Link>
              </div>

              {/* Quick Trust Badges */}
              <div className="pt-6 border-t border-slate-200/70 grid grid-cols-3 gap-4 text-xs font-mono text-slate-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>28+ MW Commissioned</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>ISO 9001:2015</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>3.2 Yr Avg Payback</span>
                </div>
              </div>
            </div>

            {/* Right Architectural Solar Image Frame (5 cols) */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-100 group">
                <img
                  src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=1000&q=80"
                  alt="LEO Commercial Rooftop Solar Engineering"
                  className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                {/* Floating Metric Card Overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl border border-slate-200 shadow-lg flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">FEATURED INSTALLATION</span>
                    <span className="text-sm font-extrabold text-slate-900">Apex Tech Park 320 kWp</span>
                    <span className="text-xs text-[#0077C8] font-semibold block">₹42.5 Lakhs Annual Savings</span>
                  </div>
                  <button 
                    onClick={() => setSelectedProject(projectsData[0])}
                    className="p-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold flex items-center gap-1"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. BRAND LOGOS & ENGINEERING CREDIBILITY */}
      <section className="border-y border-slate-200/80 bg-slate-50/60 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 font-mono mb-6">
            TRUSTED BY LEADING ENTERPRISES, INDUSTRIAL PLANTS & LUXURY ESTATE OWNERS
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all">
            {clientLogos.map((client, idx) => (
              <div key={idx} className="font-extrabold text-sm sm:text-base tracking-wider text-slate-700 font-heading">
                {client.logoText}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SHORT LEO INTRODUCTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-2xl p-8 lg:p-12 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-slate-800">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-extrabold text-amber-400 uppercase tracking-widest font-mono">
              ENGINEERING COMPANY PROFILE
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
              Built on Technical Precision, Not Template Sales.
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              LEO Solar operates as a dedicated EPC (Engineering, Procurement, and Construction) firm. We combine 3D LiDAR roof shade modeling, custom structural load calculations, and high-voltage DISCOM grid synchronization to ensure every kilowatt installed delivers maximum financial return.
            </p>
            <div className="pt-2">
              <Link 
                to="/about"
                className="inline-flex items-center gap-2 text-xs font-extrabold text-amber-400 hover:text-amber-300 uppercase tracking-wider"
              >
                <span>Learn About LEO Engineering Pedigree</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
              <div className="text-2xl font-black text-white font-heading">99.4%</div>
              <div className="text-xs text-slate-400 font-mono mt-0.5">Uptime Telemetry SLA</div>
            </div>
            <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
              <div className="text-2xl font-black text-sky-400 font-heading">25 Yrs</div>
              <div className="text-xs text-slate-400 font-mono mt-0.5">Performance Guarantee</div>
            </div>
            <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
              <div className="text-2xl font-black text-amber-400 font-heading">3D LiDAR</div>
              <div className="text-xs text-slate-400 font-mono mt-0.5">Drone Shade Audit</div>
            </div>
            <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
              <div className="text-2xl font-black text-emerald-400 font-heading">ISO 9001</div>
              <div className="text-xs text-slate-400 font-mono mt-0.5">Safety & Quality Standards</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED SOLUTIONS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <span className="text-xs font-bold text-[#0077C8] uppercase tracking-wider font-mono">
              ENGINEERING CAPABILITIES
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading tracking-tight mt-1">
              Tailored Solar Solutions
            </h2>
          </div>

          <Link
            to="/solutions"
            className="flex items-center gap-1.5 text-xs font-extrabold text-[#0077C8] hover:underline uppercase tracking-wider"
          >
            <span>Explore All Solutions</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {solutionsData.slice(0, 3).map((sol) => (
            <div key={sol.id} className="card-engineering rounded-2xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-full h-44 rounded-xl overflow-hidden bg-slate-100 mb-4">
                  <img src={sol.image} alt={sol.title} className="w-full h-full object-cover" />
                </div>
                <span className="text-[11px] font-bold text-[#0077C8] bg-sky-50 px-2.5 py-1 rounded font-mono">
                  {sol.capacityRange}
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 font-heading">
                  {sol.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {sol.shortDesc}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <Link
                  to={`/solutions#${sol.id}`}
                  className="flex items-center justify-between text-xs font-bold text-slate-900 hover:text-[#0077C8] transition-colors"
                >
                  <span>View Technical Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FEATURED PROJECTS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <span className="text-xs font-bold text-[#0077C8] uppercase tracking-wider font-mono">
              VERIFIED CASE STUDIES
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading tracking-tight mt-1">
              Featured Infrastructure Projects
            </h2>
          </div>

          <Link
            to="/projects"
            className="flex items-center gap-1.5 text-xs font-extrabold text-[#0077C8] hover:underline uppercase tracking-wider"
          >
            <span>View All Projects Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.slice(0, 3).map((project) => (
            <div 
              key={project.id} 
              onClick={() => setSelectedProject(project)}
              className="card-engineering rounded-2xl overflow-hidden cursor-pointer group"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <span className="absolute top-3 left-3 bg-slate-900/90 text-amber-400 text-[10px] font-bold font-mono px-2.5 py-1 rounded-md">
                  {project.capacity}
                </span>
              </div>

              <div className="p-5 space-y-3">
                <div className="text-[11px] font-bold text-slate-400 font-mono">
                  {project.location} • {project.category}
                </div>
                <h4 className="text-lg font-bold text-slate-900 font-heading group-hover:text-[#0077C8] transition-colors">
                  {project.title}
                </h4>
                <div className="flex justify-between items-center text-xs font-mono pt-2 border-t border-slate-100">
                  <span className="text-slate-500">Savings:</span>
                  <span className="font-bold text-[#0077C8]">{project.annualSavings}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. WHY LEO SECTION */}
      <section className="bg-slate-50 py-16 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-[#0077C8] uppercase tracking-wider font-mono">
              THE ENGINEERING ADVANTAGE
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 font-heading">
              Why Forward-Thinking Businesses Choose LEO
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: '3D LiDAR Precision',
                desc: 'Millimeter-accurate drone shade auditing eliminates hotspot generation and shade losses.',
                icon: Layers
              },
              {
                title: 'Tier-1 Hardware',
                desc: 'We exclusively deploy Tier-1 TOPCon modules and IP65 multi-MPPT smart inverters.',
                icon: Award
              },
              {
                title: '25-Yr Performance Guarantee',
                desc: 'Guaranteed 85% power retention linear output warranty backed by insurance.',
                icon: ShieldCheck
              },
              {
                title: 'Live Telemetry & SCADA',
                desc: '24/7 IoT cell monitoring alerts O&M engineers immediately if any string dips in yield.',
                icon: Activity
              }
            ].map((adv, idx) => {
              const Icon = adv.icon;
              return (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3 shadow-sm">
                  <div className="p-3 bg-sky-50 text-[#0077C8] rounded-xl inline-block">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 font-heading">
                    {adv.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {adv.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE CALCULATOR PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <span className="text-xs font-bold text-[#0077C8] uppercase tracking-wider font-mono">
            INTERACTIVE SAVINGS TOOL
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
            Calculate Your Solar ROI in Seconds
          </h2>
        </div>

        <SolarCalculatorWidget isCompact={true} />

        <div className="text-center pt-2">
          <Link
            to="/calculator"
            className="inline-flex items-center gap-2 text-xs font-extrabold text-[#0077C8] hover:underline uppercase tracking-wider"
          >
            <span>Open Advanced Solar Calculator Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 8. VERIFIED COMPANY STATISTICS */}
      <section className="bg-slate-900 text-white py-16 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {statsData.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-3xl sm:text-5xl font-black text-amber-400 font-heading">
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-white">{stat.label}</div>
                <div className="text-xs text-slate-400 max-w-xs mx-auto leading-tight">
                  {stat.sublabel}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <span className="text-xs font-bold text-[#0077C8] uppercase tracking-wider font-mono">
            CLIENT FEEDBACK
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
            Engineering Proven by Real Performance
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              quote: 'LEO Solar executed our 320 kWp rooftop array without halting IT operations for a single hour. Monthly energy costs dropped by over ₹3.5 Lakhs immediately.',
              author: 'V. R. Sharma',
              role: 'VP Operations, Apex Business Park',
              type: 'Commercial Client'
            },
            {
              quote: 'Their zero-penetration Klip-Lok mounting on our 75,000 sq ft warehouse withstands coastal cyclone winds effortlessly. Outstanding engineering team.',
              author: 'Rajesh K. Verma',
              role: 'Director, TransEast Logistics',
              type: 'Industrial Client'
            },
            {
              quote: 'The 15 kW hybrid system with Lithium storage runs our villa air conditioning through summer power cuts seamlessly. Clean, hidden conduit work.',
              author: 'Dr. K. V. Rao',
              role: 'Jubilee Hills Resident',
              type: 'Residential Client'
            }
          ].map((t, idx) => (
            <div key={idx} className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex text-amber-400 space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/80">
                <div className="font-bold text-slate-900 text-sm">{t.author}</div>
                <div className="text-xs text-slate-500">{t.role}</div>
                <div className="text-[10px] font-mono font-bold text-[#0077C8] mt-1">{t.type}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. FINAL CONVERSION BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-[#0B192C] text-white rounded-2xl p-8 sm:p-12 text-center space-y-6 shadow-2xl border border-slate-800 relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <span className="text-xs font-bold text-amber-400 bg-amber-950/80 px-3 py-1 rounded-full border border-amber-800 uppercase tracking-widest font-mono">
              READY TO LOWER ELECTRICITY COSTS?
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white">
              Request Your Custom Engineering Solar Brief Today
            </h2>
            <p className="text-slate-300 text-sm max-w-xl mx-auto">
              Get an official proposal including 3D shadow analysis, component specification, DISCOM clearance roadmap, and guaranteed financial IRR model.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                to="/request-quote"
                className="w-full sm:w-auto px-8 py-3.5 bg-[#0077C8] hover:bg-[#005FA3] text-white font-extrabold text-sm rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5 uppercase tracking-wider"
              >
                Start Smart RFQ
              </Link>
              <Link
                to="/contact"
                className="w-full sm:w-auto px-8 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm rounded-xl border border-slate-700 transition-colors"
              >
                Contact Engineering HQ
              </Link>
            </div>
          </div>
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
