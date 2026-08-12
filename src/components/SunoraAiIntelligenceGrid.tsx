import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Cpu, 
  ShieldCheck, 
  BarChart3, 
  Layers, 
  ArrowRight,
  Sparkles,
  TrendingUp,
  CheckCircle2
} from 'lucide-react';

export const SunoraAiIntelligenceGrid: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-gradient-to-b from-slate-50 to-white p-8 lg:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
        
        {/* Header Badge & Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-50 text-amber-900 border border-amber-200 rounded-full text-xs font-bold font-mono">
            <Sparkles className="w-4 h-4 text-[#F5A623]" />
            <span>SUNORA-ENGINEERED SOLAR INTELLIGENCE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading tracking-tight">
            Next-Gen AI Solar Infrastructure Analytics
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Combining LiDAR drone roof geometry, DISCOM tariff simulation, and 24/7 telemetry monitoring to guarantee peak kilowatt-hour generation.
          </p>
        </div>

        {/* 4 Feature Cards Grid (Sunora AI Style) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-xl bg-sky-50 text-[#0077C8] border border-sky-100 group-hover:scale-110 transition-transform">
                  <Layers className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-mono font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                  99.2% ACCURACY
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 font-heading">
                3D LiDAR Shade Model
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Millimeter-precise drone point clouds map shadow vectors across all 365 days, eliminating panel hotspots.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 text-[11px] font-bold text-[#0077C8] flex items-center justify-between">
              <span>Drone Roof Survey</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-xl bg-amber-50 text-[#F5A623] border border-amber-100 group-hover:scale-110 transition-transform">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-mono font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  TARIFF OPTIMIZED
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 font-heading">
                DISCOM Net Metering
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Real-time utility grid tariff synchronization guarantees maximum credit export for commercial surplus energy.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 text-[11px] font-bold text-[#F5A623] flex items-center justify-between">
              <span>Net Metering Sync</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  25-YR GUARANTEE
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 font-heading">
                IoT Plant Telemetry
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Continuous cell-level telemetry triggers immediate dispatch of O&M engineers if array output dips below 99.4%.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 text-[11px] font-bold text-emerald-600 flex items-center justify-between">
              <span>24/7 SCADA Monitored</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-xl bg-purple-50 text-purple-600 border border-purple-100 group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-mono font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                  40% TAX SAVINGS
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 font-heading">
                Section 32AC Benefits
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Accelerated 40% depreciation model allows corporate clients to offset Capex against taxable profits in Year 1.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 text-[11px] font-bold text-purple-600 flex items-center justify-between">
              <span>Section 32AC Certified</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
          </div>

        </div>

        {/* Bottom Callout Strip */}
        <div className="bg-slate-900 text-white p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500/20 rounded-xl text-amber-400 border border-amber-500/30">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold">Ready to analyze your roof's solar capacity?</div>
              <div className="text-xs text-slate-400 font-mono">Instant 3D LiDAR calculation & DISCOM net metering clearance estimate</div>
            </div>
          </div>

          <Link
            to="/calculator"
            className="px-6 py-3 bg-[#0077C8] hover:bg-[#005FA3] text-white font-extrabold text-xs rounded-xl shadow-md uppercase tracking-wider whitespace-nowrap flex items-center gap-2"
          >
            <span>Launch Solar Calculator</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};
