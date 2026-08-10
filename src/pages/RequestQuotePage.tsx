import React from 'react';
import { SmartRFQWizard } from '../components/SmartRFQWizard';
import { Sparkles, ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';

export const RequestQuotePage: React.FC = () => {
  return (
    <div className="space-y-12 pb-16 bg-white">
      
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-14 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 text-amber-400 border border-slate-700 rounded-full text-xs font-bold font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            GUIDED SMART RFQ SYSTEM
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight">
            Request a Solar Brief & Proposal
          </h1>
          <p className="text-slate-300 text-base max-w-2xl">
            A guided 6-step questionnaire that gathers your facility scope, load requirement, and roof profile to generate a customized engineering brief.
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
