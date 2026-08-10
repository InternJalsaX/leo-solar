import React from 'react';
import { SolarCalculatorWidget } from '../components/SolarCalculatorWidget';
import { Sparkles, Info } from 'lucide-react';

export const CalculatorPage: React.FC = () => {
  return (
    <div className="space-y-12 pb-16 bg-white">
      
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 text-amber-400 border border-slate-700 rounded-full text-xs font-bold font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            INTERACTIVE FINANCIAL & ENERGY DASHBOARD
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight">
            Solar Savings & ROI Engine
          </h1>
          <p className="text-slate-300 text-base max-w-2xl">
            Input your location, monthly bill, and roof dimensions to generate a recommended system size, annual kWh generation, financial payback period, and CO₂ offset.
          </p>
        </div>
      </section>

      {/* Main Interactive Widget Container */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SolarCalculatorWidget isCompact={false} />
      </section>

      {/* Engineering Disclaimers & Methodology */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex items-start gap-4">
          <Info className="w-5 h-5 text-[#0077C8] flex-shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs text-slate-600">
            <span className="font-bold text-slate-900 uppercase font-mono block">
              ENGINEERING METHODOLOGY & TRANSPARENCY DISCLAIMER
            </span>
            <p>
              Estimates are derived using standard solar irradiance data (1,450 kWh / kWp / year for Central/South India) and typical commercial/residential utility tariff Slabs (₹8.5 to ₹10.5 / kWh). Actual solar generation varies depending on roof azimuth, shade vectors, and DISCOM net-metering approvals. Request an official 3D LiDAR site survey for certified engineering numbers.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};
