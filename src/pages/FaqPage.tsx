import React from 'react';
import { FaqSection } from '../components/FaqSection';
import { SubsidySection } from '../components/SubsidySection';
import { HelpCircle } from 'lucide-react';

export const FaqPage: React.FC = () => {
  return (
    <div className="space-y-0 bg-white">
      
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 border-b border-slate-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 animate-slide-in-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-sky-950/80 text-[#38BDF8] border border-sky-800/80 rounded-full text-xs font-mono font-bold uppercase tracking-widest">
            <HelpCircle className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>EXPERT KNOWLEDGE BASE & SUBSIDY GUIDE</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading text-white tracking-tight uppercase leading-none">
            Frequently Asked Questions
          </h1>

          <p className="text-slate-300 text-base max-w-2xl font-normal pt-2">
            Get clear, engineering-backed answers on PM Surya Ghar ₹78,000 subsidies, DISCOM net metering clearance, 40% tax depreciation, and Tier-1 plant warranties.
          </p>
        </div>
      </section>

      {/* Main FAQ Accordion Section */}
      <FaqSection />

      {/* Government Subsidy Scheme Section */}
      <SubsidySection />

    </div>
  );
};
