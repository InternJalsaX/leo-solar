import React from 'react';
import { 
  ShieldCheck, 
  Building2, 
  Cpu, 
  Layers, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { statsData } from '../data/statsData';
import { Link } from 'react-router-dom';

export const About: React.FC = () => {
  return (
    <div className="space-y-16 pb-16 bg-white">
      
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 text-amber-400 border border-slate-700 rounded-full text-xs font-bold font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            ENGINEERING COMPANY PROFILE
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight">
            About LEO Solar Enterprises
          </h1>
          <p className="text-slate-300 text-base max-w-2xl">
            A specialized solar EPC and energy technology firm built on structural safety, LiDAR-grade precision, and 25-year performance warranties.
          </p>
        </div>
      </section>

      {/* LEO Story & Engineering Philosophy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold text-[#0077C8] uppercase tracking-wider font-mono">
              OUR FOUNDATIONAL STORY
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 font-heading">
              Engineering Reliability into Every Kilowatt
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Founded by structural and electrical engineers, LEO Solar was established to solve a growing issue in the clean energy industry: low-quality installations that drop in yield after just 3 to 4 years due to poor mounting, thermal hotspots, and inadequate grid protection.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              We treat every solar power plant as a 25-year high-yield asset. By combining 3D LiDAR drone surveying, FEA wind load stress analysis, and Tier-1 hardware partnerships, LEO has built over 28+ MW of verified solar infrastructure across commercial office parks, manufacturing plants, and luxury residences.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-sky-50 border border-sky-100 p-4 rounded-xl">
                <span className="text-xs font-bold text-[#0077C8] font-mono block">ISO 9001:2015</span>
                <span className="text-sm font-extrabold text-slate-900">Certified Quality Management</span>
              </div>
              <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl">
                <span className="text-xs font-bold text-amber-800 font-mono block">MNRE APPROVED</span>
                <span className="text-sm font-extrabold text-slate-900">Government Channel Partner</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
              <img 
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80" 
                alt="LEO Solar Engineering Team" 
                className="w-full h-[420px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs font-mono text-amber-400 font-bold block">TECHNICAL RIGOR</span>
                <div className="text-lg font-bold font-heading">IEC 62446 Thermographic & Electrical Audits</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Engineering Philosophy Cards */}
      <section className="bg-slate-50 py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold text-[#0077C8] uppercase tracking-wider font-mono">
              CORE PRINCIPLES
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 font-heading">
              Our 4 Pillars of Engineering Quality
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Structural Safety First',
                desc: 'All mounting structures are FEA wind-load modeled up to 180 km/h with zero roof leaks guaranteed.',
                icon: ShieldCheck
              },
              {
                title: 'Tier-1 Only Hardware',
                desc: 'We never compromise. We exclusively deploy TOPCon N-type modules and IP65 string inverters.',
                icon: Cpu
              },
              {
                title: 'DISCOM Compliance',
                desc: 'In-house regulatory liaisons handle CEIG safety testing, transformer load sync, and net meters.',
                icon: Building2
              },
              {
                title: '25-Yr Telemetry Uptime',
                desc: 'IoT cloud telemetry continuously monitors cell health, maintaining 99.4% plant uptime.',
                icon: Layers
              }
            ].map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3 shadow-sm">
                  <div className="p-3 bg-sky-50 text-[#0077C8] rounded-xl inline-block">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 font-heading">{pillar.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tier-1 Hardware & EPC Partnerships */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-[#0077C8] uppercase tracking-wider font-mono">
            GLOBAL HARDWARE ALLIANCES
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 font-heading">
            Tier-1 Module & Inverter Partners
          </h2>
          <p className="text-slate-600 text-sm">
            We partner directly with leading tier-1 equipment manufacturers to secure direct factory warranties for our clients.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { name: 'SMA Solar', type: 'Central & String Inverters' },
            { name: 'Sungrow', type: 'High-Efficiency Inverters' },
            { name: 'Enphase', type: 'Smart Microinverters' },
            { name: 'Waaree Solar', type: 'N-Type TOPCon Modules' },
            { name: 'Adani Solar', type: 'Bifacial Mono Modules' },
            { name: 'SolarEdge', type: 'DC Power Optimizers' }
          ].map((partner, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-200 p-5 rounded-xl text-center space-y-1">
              <div className="font-extrabold text-slate-900 text-sm font-heading">{partner.name}</div>
              <div className="text-[10px] text-slate-500 font-mono">{partner.type}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Company Leadership & Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-[#0077C8] uppercase tracking-wider font-mono">
            LEADERSHIP TEAM
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 font-heading">
            Led by Power System Engineers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: 'Er. Rajesh V. Rao',
              role: 'Managing Director & Founder',
              exp: '18+ Years in Electrical Infrastructure & Power Systems (M.Tech Power Engg)',
              image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80'
            },
            {
              name: 'Dr. Ananya Sundaram',
              role: 'Chief Technology Officer (CTO)',
              exp: 'Ph.D. Photovoltaic Systems, Specialist in N-Type TOPCon Cell Degradation',
              image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
            },
            {
              name: 'Vikramaditya Verma',
              role: 'Head of Civil & Structural EPC',
              exp: '14+ Years Executing Wind & Heavy Industrial Structural Metal Clamping',
              image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80'
            }
          ].map((member, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-2xl overflow-hidden p-5 space-y-3 shadow-sm">
              <div className="h-56 rounded-xl overflow-hidden bg-slate-100 mb-3">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-heading">{member.name}</h3>
              <div className="text-xs font-extrabold text-[#0077C8] font-mono">{member.role}</div>
              <p className="text-xs text-slate-600">{member.exp}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Verified Stats Banner */}
      <section className="bg-slate-900 text-white py-16 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
            Verified LEO Engineering Milestones
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {statsData.map((stat, idx) => (
              <div key={idx} className="bg-slate-800/80 p-6 rounded-xl border border-slate-700">
                <div className="text-3xl sm:text-4xl font-black text-amber-400 font-heading">{stat.value}</div>
                <div className="text-sm font-bold text-white mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-sky-50 border border-sky-200 p-8 rounded-2xl space-y-4">
          <h3 className="text-2xl font-extrabold text-slate-900 font-heading">
            Partner with LEO Solar for Your Energy Transition
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
            Speak directly with our senior power engineers to schedule a 3D LiDAR roof audit.
          </p>
          <div className="pt-2">
            <Link
              to="/request-quote"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0077C8] hover:bg-[#005FA3] text-white text-xs font-extrabold rounded-xl uppercase tracking-wider"
            >
              <span>Submit Project Brief</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
