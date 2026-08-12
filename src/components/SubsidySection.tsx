import React, { useState } from 'react';
import { Sparkles, CheckCircle2, Building2, Home as HomeIcon, Award } from 'lucide-react';
import { PillButton } from './ui/pill-button';

export const SubsidySection: React.FC = () => {
  const [selectedKw, setSelectedKw] = useState<number>(3);
  const [isSpecialState, setIsSpecialState] = useState<boolean>(false);

  // Compute Subsidy based on Government Rules
  const computeSubsidy = (kw: number, special: boolean) => {
    let base = 0;
    if (kw <= 2) {
      base = kw * 30000;
    } else if (kw === 3) {
      base = 60000 + 18000; // 78,000 max cap
    } else {
      base = 78000; // Capped at 78,000 for >3kW
    }

    if (special) {
      base = Math.round(base * 1.1);
    }
    return base;
  };

  const currentSubsidy = computeSubsidy(selectedKw, isSpecialState);

  return (
    <section className="py-24 bg-[#090606] text-white border-b border-slate-800 relative overflow-hidden">
      
      {/* Background Accent Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-sky-950/80 text-[#38BDF8] border border-sky-800/80 rounded-full text-xs font-mono font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>CENTRAL GOVERNMENT SOLAR SUBSIDY SCHEME</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading text-white tracking-tight uppercase">
            PM Surya Ghar Subsidy Benefits
          </h2>

          <p className="text-base text-slate-300 font-normal leading-relaxed">
            Get up to <span className="text-[#38BDF8] font-bold">₹78,000 direct bank transfer (DBT) subsidy</span> under the National Rooftop Solar Scheme. LEO Solar is an empanelled MNRE vendor handling end-to-end portal clearance.
          </p>
        </div>

        {/* Subsidy Benefit Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Card: Residential Subsidy Structure (7 cols) */}
          <div className="lg:col-span-7 bg-[#120E0E] p-8 rounded-3xl border border-slate-800 space-y-8 shadow-2xl flex flex-col justify-between">
            
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-sky-950 text-[#38BDF8] rounded-2xl border border-sky-800">
                    <HomeIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black font-heading text-white uppercase">
                      Residential Households
                    </h3>
                    <p className="text-xs font-mono text-slate-400">Direct Bank Transfer (DBT)</p>
                  </div>
                </div>

                <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800 uppercase">
                  MNRE Empanelled
                </span>
              </div>

              {/* 3 Tier Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                <div className="bg-[#1A1414] p-5 rounded-2xl border border-slate-800 space-y-2">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">System Size: 1–2 kW</span>
                  <div className="text-2xl font-black font-heading text-[#38BDF8]">
                    ₹30,000 <span className="text-xs font-normal text-slate-400">/ kW</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono block">Up to ₹60,000 total</span>
                </div>

                <div className="bg-[#1A1414] p-5 rounded-2xl border border-slate-800 space-y-2">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">Additional 3rd kW</span>
                  <div className="text-2xl font-black font-heading text-white">
                    ₹18,000 <span className="text-xs font-normal text-slate-400">/ kW</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono block">For capacity up to 3 kW</span>
                </div>

                <div className="bg-[#1A1414] p-5 rounded-2xl border border-slate-800 space-y-2 border-l-2 border-l-[#38BDF8]">
                  <span className="text-[10px] font-mono font-bold text-[#38BDF8] uppercase block">Maximum Cap</span>
                  <div className="text-2xl font-black font-heading text-[#38BDF8]">
                    ₹78,000
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono block">For systems ≥ 3 kW</span>
                </div>

              </div>

              {/* Special States Callout Banner */}
              <div className="bg-sky-950/50 p-4 rounded-2xl border border-sky-800/60 flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2 text-slate-200">
                  <Award className="w-4 h-4 text-[#38BDF8]" />
                  <span>Hilly / Special Category States:</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsSpecialState(!isSpecialState)}
                  className={`font-extrabold px-3 py-1 rounded transition-colors text-xs cursor-pointer ${
                    isSpecialState 
                      ? 'bg-[#38BDF8] text-slate-950 font-bold shadow-md' 
                      : 'text-[#38BDF8] bg-sky-900/60 hover:bg-sky-900'
                  }`}
                >
                  {isSpecialState ? '✓ Special State (+10% Active)' : '+10% Additional Subsidy'}
                </button>
              </div>

            </div>

            {/* Consumption Matrix Table */}
            <div className="space-y-3 pt-4 border-t border-slate-800">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block">
                Recommended Capacity by Monthly Electricity Consumption
              </span>

              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="bg-[#1A1414] p-3 rounded-xl border border-slate-800">
                  <div className="text-slate-400 text-[10px]">0 – 150 Units</div>
                  <div className="font-bold text-white mt-1">1 – 2 kW</div>
                </div>

                <div className="bg-[#1A1414] p-3 rounded-xl border border-slate-800">
                  <div className="text-slate-400 text-[10px]">150 – 300 Units</div>
                  <div className="font-bold text-[#38BDF8] mt-1">2 – 3 kW</div>
                </div>

                <div className="bg-[#1A1414] p-3 rounded-xl border border-slate-800">
                  <div className="text-slate-400 text-[10px]">300+ Units</div>
                  <div className="font-bold text-white mt-1">Above 3 kW</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Card: Housing Societies (GHS / RWA) (5 cols) */}
          <div className="lg:col-span-5 bg-[#120E0E] p-8 rounded-3xl border border-slate-800 space-y-6 shadow-2xl flex flex-col justify-between">
            
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-sky-950 text-[#38BDF8] rounded-2xl border border-sky-800">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-black font-heading text-white uppercase">
                    GHS / RWA Societies
                  </h3>
                  <p className="text-xs font-mono text-slate-400">Group Housing & Welfare Associations</p>
                </div>
              </div>

              <div className="bg-[#1A1414] p-6 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono font-bold text-slate-400 uppercase">Common Facility Subsidy</span>
                  <span className="text-xs font-mono text-emerald-400 font-bold">Up to 500 kW</span>
                </div>
                <div className="text-3xl font-black font-heading text-[#38BDF8]">
                  ₹18,000 <span className="text-sm font-normal text-slate-400">/ kW</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-normal">
                  Calculated @ 3 kW per house for common facilities including EV charging, water pumps, and elevator lighting.
                </p>
              </div>

              <ul className="space-y-3 text-xs font-mono text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>EV Charging Infrastructure Subsidy Included</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Combined with individual resident plant capacity</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Automated DISCOM Net-Metering Clearance</span>
                </li>
              </ul>
            </div>

            {/* Quick Interactive Subsidy Calculator Box */}
            <div className="bg-[#1A1414] p-5 rounded-2xl border border-slate-800 space-y-4 pt-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono font-bold text-slate-300 uppercase">Quick Subsidy Calculator</span>
                <span className="text-sm font-black font-mono text-[#38BDF8]">{selectedKw} kW System</span>
              </div>

              <input
                type="range"
                min="1"
                max="10"
                step="1"
                value={selectedKw}
                onChange={(e) => setSelectedKw(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#0077C8]"
              />

              <div className="flex justify-between items-center text-xs font-mono pt-2 border-t border-slate-800">
                <span className="text-slate-400">Government Subsidy:</span>
                <span className="text-base font-extrabold text-emerald-400">₹{currentSubsidy.toLocaleString('en-IN')}</span>
              </div>

              <PillButton to="/request-quote" variant="filled" size="sm" className="w-full justify-center mt-2">
                Claim Government Subsidy
              </PillButton>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
