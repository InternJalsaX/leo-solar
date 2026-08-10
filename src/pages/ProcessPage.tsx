import React from 'react';
import { InteractiveProcessStepper } from '../components/InteractiveProcessStepper';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ProcessPage: React.FC = () => {
  return (
    <div className="space-y-12 pb-16 bg-white">
      
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 text-amber-400 border border-slate-700 rounded-full text-xs font-bold font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            END-TO-END PROJECT LIFECYCLE
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight">
            How LEO Solar Works
          </h1>
          <p className="text-slate-300 text-base max-w-2xl">
            A transparent 6-stage engineering journey from initial feasibility analysis and 3D LiDAR drone mapping to DISCOM net-metering and 25-year SCADA telemetry.
          </p>
        </div>
      </section>

      {/* Main Interactive Stepper */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <InteractiveProcessStepper />
      </section>

      {/* Next Step Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900 font-heading">
              Ready to start Stage 01: Discover?
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Submit your property details to initiate a preliminary load assessment with our engineering team.
            </p>
          </div>

          <Link
            to="/request-quote"
            className="px-6 py-3 bg-[#0077C8] hover:bg-[#005FA3] text-white text-xs font-extrabold rounded-lg shadow-sm transition-all uppercase tracking-wider whitespace-nowrap flex items-center gap-2"
          >
            <span>Request Initial Assessment</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </div>
  );
};
