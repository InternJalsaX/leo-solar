import React from 'react';
import { SmartRFQWizard } from '../components/SmartRFQWizard';
import { ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';

export const RequestQuotePage: React.FC = () => {
  return (
    <div className="space-y-12 pb-16 bg-white">
      
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 border-b border-slate-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 animate-slide-in-left">

          {/* BIG Smart RFQ Headline with Slide-in Left Fade-in Animation */}
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black font-heading text-white tracking-tight uppercase leading-none">
            Smart RFQ
          </h1>

          {/* Subtext below big font */}
          <p className="text-lg sm:text-2xl font-extrabold font-mono text-[#38BDF8] tracking-wider uppercase pt-1">
            smart request for quote
          </p>

          <p className="text-slate-300 text-base max-w-2xl font-normal pt-2">
            A guided questionnaire that gathers your facility scope, load requirement, and roof profile to generate a customized engineering brief.
          </p>
        </div>
      </section>

      {/* Main Wizard */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SmartRFQWizard />
      </section>

      {/* Guarantee & Privacy Assurances */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center text-xs text-slate-600 font-mono">
          <div className="flex items-center justify-center gap-2 bg-slate-50 p-3 rounded-lg border border-slate-200">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Zero Spam Guarantee</span>
          </div>
          <div className="flex items-center justify-center gap-2 bg-slate-50 p-3 rounded-lg border border-slate-200">
            <Clock className="w-4 h-4 text-[#0077C8]" />
            <span>4-Hour SLA Response</span>
          </div>
          <div className="flex items-center justify-center gap-2 bg-slate-50 p-3 rounded-lg border border-slate-200">
            <CheckCircle2 className="w-4 h-4 text-amber-600" />
            <span>Licensed Engineers Only</span>
          </div>
        </div>
      </section>

    </div>
  );
};
