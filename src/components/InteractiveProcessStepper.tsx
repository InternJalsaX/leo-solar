import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Layers, 
  Wrench, 
  Zap, 
  Activity, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export const processSteps = [
  {
    stepNum: '01',
    id: 'discover',
    title: 'Discover',
    subtitle: 'Initial Consultation & Load Profile Analysis',
    icon: Search,
    duration: 'Day 1 - Day 2',
    overview: 'Our senior energy consultant evaluates historical utility electricity bills, hourly load patterns, and site constraints to define project feasibility.',
    technicalDetails: [
      'Comprehensive hourly load profile profiling across 12-month billing cycles',
      'Preliminary economic ROI analysis & tariff escalation modeling',
      'Identification of DISCOM net-metering & banking policies',
      'Budgetary estimation & CAPEX / OPEX OPEX options'
    ],
    deliverable: 'Preliminary Solar Energy Feasibility Report'
  },
  {
    stepNum: '02',
    id: 'assess',
    title: 'Assess',
    subtitle: '3D LiDAR Roof Mapping & Geotechnical Audit',
    icon: MapPin,
    duration: 'Day 3 - Day 5',
    overview: 'Aerial drone surveying captures millimeter-precise 3D point cloud data to map roof obstructions, shade vectors, and structural load capacities.',
    technicalDetails: [
      '3D LiDAR drone roof audit to map shadows throughout 365 solar trajectories',
      'Structural load assessment (NBC & IS 875 wind speed compliance)',
      'Ground soil resistivity & pile load testing for ground-mounted sites',
      'CEIG electrical safety clearance preparation'
    ],
    deliverable: 'Certified 3D Roof Shade Map & Structural Audit'
  },
  {
    stepNum: '03',
    id: 'design',
    title: 'Design',
    subtitle: 'Custom Electrical Engineering & 3D CAD Modeling',
    icon: Layers,
    duration: 'Day 6 - Day 10',
    overview: 'Engineers construct single-line electrical diagrams (SLD), array stringing plans, and custom mounting bracket blueprints to maximize lifetime yield.',
    technicalDetails: [
      'PVSyst 3D simulation predicting annual generation with 99% confidence interval',
      'String matching & DC cable voltage drop optimization (< 1.5% loss)',
      'Zero-penetration clamp design or elevated HDG structure fabrication plan',
      'Protection coordination plan (AC/DC SPDs, isolation switches & earth mat)'
    ],
    deliverable: 'Detailed Engineering Pack (SLD, CAD & PVSyst Report)'
  },
  {
    stepNum: '04',
    id: 'install',
    title: 'Install',
    subtitle: 'Precision Mechanical Mounting & Electrical Stringing',
    icon: Wrench,
    duration: 'Day 11 - Day 25',
    overview: 'Certified mechanical & electrical technicians execute structural mounting, module placement, inverter mounting, and cable tray trunking.',
    technicalDetails: [
      'Calibrated torque tightening of aluminum clamps with EPDM weather seals',
      'Tier-1 TOPCon Glass-Glass module installation with MC4 crimping',
      'IP65 multi-MPPT String Inverter setup & surge protection wiring',
      'High-voltage transformer substation civil & electrical assembly (if C&I)'
    ],
    deliverable: 'Completed Physical Infrastructure Ready for Testing'
  },
  {
    stepNum: '05',
    id: 'connect',
    title: 'Connect',
    subtitle: 'DISCOM Inspection, Net-Metering & Grid Synchronization',
    icon: Zap,
    duration: 'Day 26 - Day 30',
    overview: 'LEO grid liaison officers coordinate state electrical inspector (CEIG) inspection, bi-directional net meter installation, and DISCOM synchronization.',
    technicalDetails: [
      'CEIG safety audit & relay coordination sign-off',
      'Bi-directional net-meter calibration & DISCOM meter exchange',
      'Anti-Islanding safety test & zero-export controller synchronization',
      'Official grid interconnect commissioning certificate'
    ],
    deliverable: 'DISCOM Net-Metering Permission & Grid Sync Certificate'
  },
  {
    stepNum: '06',
    id: 'generate',
    title: 'Generate',
    subtitle: 'SCADA Telemetry, Yield Optimization & 25-Yr O&M',
    icon: Activity,
    duration: 'Day 31 Onwards (25 Years)',
    overview: 'Plant goes live. Centralized SCADA IoT telemetry streams real-time cell performance data, automatically dispatching O&M cleaning & thermal audits.',
    technicalDetails: [
      'Cloud SCADA dashboard access via web & mobile app for plant owner',
      'Automated string imbalance and thermal hot-spot alert system',
      'Scheduled bi-weekly RO water panel washing & torque maintenance',
      'Guaranteed Performance Ratio (PR > 81%) SLA maintenance'
    ],
    deliverable: '25-Year Performance & Yield Uptime SLA'
  }
];

export const InteractiveProcessStepper: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const activeStep = processSteps[activeStepIndex];
  const Icon = activeStep.icon;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-xl p-6 lg:p-10">
      
      {/* Top Stepper Tabs Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 border-b border-slate-200 pb-6 mb-8">
        {processSteps.map((step, idx) => {
          const isSelected = idx === activeStepIndex;
          const StepIcon = step.icon;
          return (
            <button
              key={step.id}
              onClick={() => setActiveStepIndex(idx)}
              className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${
                isSelected 
                  ? 'bg-slate-900 border-slate-900 text-white shadow-md ring-2 ring-[#0077C8]' 
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center gap-1 mb-1">
                <span className={`text-[10px] font-mono font-bold ${isSelected ? 'text-amber-400' : 'text-[#0077C8]'}`}>
                  {step.stepNum}
                </span>
                <StepIcon className={`w-3.5 h-3.5 ${isSelected ? 'text-sky-400' : 'text-slate-500'}`} />
              </div>
              <span className="text-xs font-bold font-heading">{step.title}</span>
            </button>
          );
        })}
      </div>

      {/* Active Step Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Explanation Column (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-sky-50 text-[#0077C8] rounded-xl border border-sky-100">
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#0077C8] uppercase tracking-wider font-mono">
                STAGE {activeStep.stepNum} OF 06 • EST. TIMELINE: {activeStep.duration}
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900 font-heading">
                {activeStep.title}: {activeStep.subtitle}
              </h3>
            </div>
          </div>

          <p className="text-slate-600 text-sm leading-relaxed">
            {activeStep.overview}
          </p>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">
              ENGINEERING PROTOCOLS & EXECUTIONS
            </h4>
            <div className="space-y-2">
              {activeStep.technicalDetails.map((detail, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between bg-sky-50/60 border border-sky-200 p-4 rounded-xl text-xs">
            <span className="font-bold text-slate-700">Stage Key Deliverable:</span>
            <span className="font-extrabold text-[#0077C8] font-mono">{activeStep.deliverable}</span>
          </div>
        </div>

        {/* Right Stepper Progress Card (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 space-y-6">
          <div className="flex justify-between items-center border-b border-slate-800 pb-4">
            <div>
              <span className="text-[10px] font-mono text-amber-400 uppercase">LEO CUSTOMER LIFECYCLE</span>
              <div className="text-lg font-bold font-heading text-white">Engineering Quality Gate</div>
            </div>
            <ShieldCheck className="w-6 h-6 text-sky-400" />
          </div>

          <div className="space-y-4">
            {processSteps.map((s, idx) => {
              const isPast = idx < activeStepIndex;
              const isCurrent = idx === activeStepIndex;
              return (
                <div 
                  key={s.id} 
                  onClick={() => setActiveStepIndex(idx)}
                  className={`flex items-center justify-between p-3 rounded-lg border text-xs cursor-pointer transition-all ${
                    isCurrent 
                      ? 'bg-[#0077C8] border-[#0077C8] text-white font-bold shadow-md'
                      : isPast
                        ? 'bg-slate-800/80 border-slate-700 text-emerald-400'
                        : 'bg-slate-900/50 border-slate-800 text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs">{s.stepNum}</span>
                    <span>{s.title} — {s.subtitle.split('&')[0]}</span>
                  </div>
                  {isPast && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  {isCurrent && <ArrowRight className="w-4 h-4 text-white animate-pulse" />}
                </div>
              );
            })}
          </div>

          <div className="pt-2 text-center text-[11px] text-slate-400 font-mono">
            Every step is signed off by a licensed electrical engineer.
          </div>
        </div>

      </div>
    </div>
  );
};
