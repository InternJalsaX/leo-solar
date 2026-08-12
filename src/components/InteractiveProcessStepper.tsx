import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Layers, 
  Wrench, 
  Zap, 
  Activity, 
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const processSteps = [
  {
    stepNum: '01',
    id: 'discover',
    title: 'Discover',
    titleTe: 'పరిశీలన',
    subtitle: 'Initial Consultation & Load Profile Analysis',
    subtitleTe: 'ప్రాథమిక విశ్లేషణ & విద్యుత్ వాడకం అధ్యయనం',
    icon: Search,
    duration: 'Day 1 - Day 2',
    durationTe: 'రోజు 1 - రోజు 2',
    overview: 'Our senior energy consultant evaluates historical utility electricity bills, hourly load patterns, and site constraints to define project feasibility.',
    overviewTe: 'మా సీనియర్ సోలార్ ఇంజనీర్లు మీ గత కరెంట్ బిల్లులు మరియు కరెంట్ అవసరాలను పరిశీలించి అనుకూలమైన సోలార్ ప్రణాళికను సిద్ధం చేస్తారు.',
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
    titleTe: 'రూఫ్ సర్వే',
    subtitle: '3D LiDAR Roof Mapping & Geotechnical Audit',
    subtitleTe: '3D డ్రోన్ రూఫ్ మ్యాపింగ్ & లోడ్ పరీక్ష',
    icon: MapPin,
    duration: 'Day 3 - Day 5',
    durationTe: 'రోజు 3 - రోజు 5',
    overview: 'Aerial drone surveying captures millimeter-precise 3D point cloud data to map roof obstructions, shade vectors, and structural load capacities.',
    overviewTe: 'డ్రోన్ సహాయంతో రూఫ్‌టాప్ 3D సర్వే చేసి నీడ పడే ప్రాంతాలు మరియు రూఫ్ బలాన్ని కచ్చితంగా లెక్కిస్తాం.',
    technicalDetails: [
      '3D LiDAR drone roof audit to map shadows throughout 365 solar trajectories',
      'Civil structural load tolerance testing & wind speed simulation',
      'Single Line Diagram (SLD) electrical design & cable routing path',
      '3D CAD shadow simulation report'
    ],
    deliverable: '3D Shade Vector Audit & Civil Load Clearance'
  },
  {
    stepNum: '03',
    id: 'design',
    title: 'Design',
    titleTe: 'డిజైన్',
    subtitle: 'Custom CAD Engineering & Statutory Approvals',
    subtitleTe: 'వివరణాత్మక CAD డిజైన్ & DISCOM అనుమతులు',
    icon: Layers,
    duration: 'Day 6 - Day 12',
    durationTe: 'రోజు 6 - రోజు 12',
    overview: 'Detailed electrical CAD schematics are generated and submitted to DISCOM utility engineers for net-metering approval and CEIG safety clearance.',
    overviewTe: 'డిస్కమ్ అనుమతుల కోసం సరియైన ఎలక్ట్రికల్ CAD ప్లాన్‌లను మరియు నెట్-మీటరింగ్ దరఖాస్తును సమర్పిస్తాం.',
    technicalDetails: [
      'Bespoke string design optimizing panel tilt & orientation',
      'DISCOM Net-metering application & feasibility approval filing',
      'CEIG statutory safety drawing submission & inspection coordination',
      'Finalized Bill of Materials (BOM) with Tier-1 component specs'
    ],
    deliverable: 'DISCOM Feasibility Letter & Approved CAD Drawing'
  },
  {
    stepNum: '04',
    id: 'install',
    title: 'Install',
    titleTe: 'ఇన్‌స్టాలేషన్',
    subtitle: 'Zero-Penetration Mounting & Tier-1 Wiring',
    subtitleTe: 'మన్నికైన మౌంటింగ్ & వైరింగ్ బిగింపు',
    icon: Wrench,
    duration: 'Day 13 - Day 22',
    durationTe: 'రోజు 13 - రోజు 22',
    overview: 'Certified solar technicians execute structural mounting, module placement, and inverter wiring compliant with IEC & MNRE safety standards.',
    overviewTe: 'అనుభవజ్ఞులైన ఇంజనీర్లు మీ భవనంపై ఎటువంటి నష్టం కలగకుండా నాణ్యమైన సోలార్ ప్యానెల్స్ మరియు ఇన్‌వర్టర్లు అమరుస్తారు.',
    technicalDetails: [
      'Hot-dip galvanized / aluminum rail structural erection',
      'Tier-1 TOPCon panel mounting with stainless steel fasteners',
      'UV-resistant DC cablings with IP67 MC4 connector crimping',
      'Comprehensive grounding, earthing pits & lightning protection'
    ],
    deliverable: 'Fully Installed Rooftop Array Ready For Testing'
  },
  {
    stepNum: '05',
    id: 'grid',
    title: 'Grid Sync',
    titleTe: 'గ్రిడ్ అనుసంధానం',
    subtitle: 'DISCOM Bi-Directional Net-Meter Synchronization',
    subtitleTe: 'DISCOM బై-డైరెక్షనల్ మీటర్ బిగింపు',
    icon: Zap,
    duration: 'Day 23 - Day 30',
    durationTe: 'రోజు 23 - రోజు 30',
    overview: 'Utility engineers inspect the plant, replace the existing meter with a bi-directional net meter, and grant official grid synchronization clearance.',
    overviewTe: 'విద్యుత్ శాఖ అధికారులు ప్లాంట్‌ను తనిఖీ చేసి బై-డైరెక్షనల్ నెట్ మీటర్‌ను అమర్చి గ్రిడ్‌కు అనుసంధానిస్తారు.',
    technicalDetails: [
      'Pre-commissioning insulation resistance (Megger) testing',
      'DISCOM official site inspection & transformer matching audit',
      'Bi-directional meter installation & net-metering commissioning',
      'PM Surya Ghar DBT subsidy claim portal upload'
    ],
    deliverable: 'DISCOM Commissioning Certificate & Active Net-Meter'
  },
  {
    stepNum: '06',
    id: 'monitor',
    title: 'Monitor',
    titleTe: 'కంటిన్యూయస్ మానిటరింగ్',
    subtitle: 'SCADA Remote Telemetry & 25-Year SLA Warranties',
    subtitleTe: '24/7 లైవ్ మానిటరింగ్ & 25 ఏళ్ల వారంటీ',
    icon: Activity,
    duration: 'Day 31 Onwards (25 Years)',
    durationTe: 'రోజు 31 నుండి (25 సంవత్సరాలు)',
    overview: 'Plant goes live. Centralized SCADA IoT telemetry streams real-time cell performance data, automatically dispatching O&M cleaning & thermal audits.',
    overviewTe: 'ప్లాంట్ ప్రారంభమైన తర్వాత స్మార్ట్ SCADA యాప్ ద్వారా రోజూ కరెంట్ ఉత్పత్తిని మీ ఫోన్‌లో గమనించవచ్చు.',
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
  const { language } = useLanguage();
  const isTe = language === 'te';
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
                <StepIcon className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-bold font-heading">
                {isTe ? step.titleTe : step.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Step Panel Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Stage Specs & Overview (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#0077C8]/10 text-[#0077C8] rounded-xl">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-[#0077C8] uppercase">
                  {isTe ? `దశ ${activeStep.stepNum}` : `STAGE ${activeStep.stepNum}`}
                </span>
                <h3 className="text-2xl font-black font-heading text-slate-900">
                  {isTe ? activeStep.titleTe : activeStep.title}
                </h3>
              </div>
            </div>
            <span className="text-xs font-mono font-bold bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full border border-slate-200">
              ⏱ {isTe ? activeStep.durationTe : activeStep.duration}
            </span>
          </div>

          <div className="space-y-2">
            <h4 className="text-base font-extrabold text-slate-800 font-heading">
              {isTe ? activeStep.subtitleTe : activeStep.subtitle}
            </h4>
            <p className="text-slate-600 text-sm leading-relaxed">
              {isTe ? activeStep.overviewTe : activeStep.overview}
            </p>
          </div>

          {/* Technical Checklist */}
          <div className="space-y-3 pt-2">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
              {isTe ? 'సాంకేతిక చర్యలు' : 'TECHNICAL EXECUTION CHECKLIST'}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeStep.technicalDetails.map((detail, idx) => (
                <div key={idx} className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-xs font-medium text-slate-700 leading-snug">{detail}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Deliverable Box & SLA Guarantee (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 space-y-4 shadow-lg">
            <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-widest">
              {isTe ? 'అధికారిక మైలురాయి' : 'OFFICIAL MILESTONE DELIVERABLE'}
            </span>
            <h4 className="text-lg font-bold font-heading text-white">
              {activeStep.deliverable}
            </h4>
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>LEO Solar Engineering SLA</span>
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </div>
          </div>

          <div className="bg-amber-500/10 border border-amber-500/30 p-5 rounded-2xl text-amber-900 text-xs space-y-2">
            <div className="flex items-center gap-2 font-bold font-mono">
              <ShieldCheck className="w-4 h-4 text-amber-600" />
              <span>DISCOM Net-Metering Guarantee</span>
            </div>
            <p className="text-amber-800 text-[11px] leading-relaxed">
              All electrical schematics comply with Central Electricity Authority (CEA) guidelines and regional DISCOM net-metering regulations.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
