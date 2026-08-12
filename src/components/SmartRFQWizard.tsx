import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Home as HomeIcon, 
  Building, 
  Factory, 
  GraduationCap, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Send, 
  Sparkles
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface RFQState {
  powering: string;
  location: string;
  pinCode: string;
  monthlyBill: number;
  roofType: string;
  roofArea: string;
  requirement: string;
  fullName: string;
  phone: string;
  email: string;
  notes: string;
}

export const SmartRFQWizard: React.FC = () => {
  const { language } = useLanguage();
  const routerState = useLocation().state as any;

  const [step, setStep] = useState<number>(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState('');

  const [formData, setFormData] = useState<RFQState>({
    powering: routerState?.propertyType || 'Home',
    location: routerState?.pinCode ? `PIN ${routerState.pinCode}` : '',
    pinCode: routerState?.pinCode || '',
    monthlyBill: routerState?.monthlyBill || 15000,
    roofType: 'Concrete Flat',
    roofArea: '500 - 1000 sq ft',
    requirement: 'Maximum Savings & Net Metering',
    fullName: '',
    phone: '',
    email: routerState?.userEmail || '',
    notes: ''
  });

  useEffect(() => {
    if (routerState) {
      if (routerState.propertyType) {
        setFormData(prev => ({ ...prev, powering: routerState.propertyType }));
      }
    }
  }, [routerState]);

  const updateField = (key: keyof RFQState, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    if (step < 6) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = 'LEO-' + Math.floor(100000 + Math.random() * 900000);
    setReferenceId(ref);
    setIsSubmitted(true);
  };

  const isTe = language === 'te';

  const stepsList = [
    { num: '01', title: isTe ? 'భవనం రకం' : 'Powering' },
    { num: '02', title: isTe ? 'ప్రాంతం' : 'Location' },
    { num: '03', title: isTe ? 'విద్యుత్ వినియోగం' : 'Usage' },
    { num: '04', title: isTe ? 'రూఫ్ ప్రొఫైల్' : 'Property' },
    { num: '05', title: isTe ? 'అవసరం' : 'Requirement' },
    { num: '06', title: isTe ? 'చిరునామా' : 'Contact' }
  ];

  if (isSubmitted) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-xl animate-fade-in">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-wider font-mono">
          RFQ Successfully Logged
        </span>

        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-4 font-heading">
          Your Solar Brief Received
        </h3>

        <p className="text-slate-600 mt-2 text-sm max-w-md mx-auto">
          Reference ID: <span className="font-mono font-bold text-slate-900">{referenceId}</span>. A senior LEO Solar engineering specialist will review your property brief and reach out within 4 business hours.
        </p>

        {/* Your Solar Brief Summary */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 mt-6 text-left text-xs space-y-2 font-mono">
          <div className="font-bold text-slate-900 uppercase border-b border-slate-200 pb-2 mb-2 font-heading">
            SUMMARY BRIEF — {referenceId}
          </div>
          <div className="grid grid-cols-2 gap-2 text-slate-700">
            <div><span className="text-slate-400">Powering:</span> {formData.powering}</div>
            <div><span className="text-slate-400">Location:</span> {formData.location || formData.pinCode}</div>
            <div><span className="text-slate-400">Monthly Bill:</span> ₹{formData.monthlyBill.toLocaleString('en-IN')}</div>
            <div><span className="text-slate-400">Roof Area:</span> {formData.roofArea}</div>
            <div><span className="text-slate-400">Requirement:</span> {formData.requirement}</div>
            <div><span className="text-slate-400">Contact:</span> {formData.fullName} ({formData.phone})</div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={`https://wa.me/919876543210?text=Hi%20LEO%20Solar,%20I%20just%20submitted%20RFQ%20${referenceId}`}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2"
          >
            <span>Connect on WhatsApp Instant</span>
          </a>
          <button
            onClick={() => {
              setIsSubmitted(false);
              setStep(1);
            }}
            className="w-full sm:w-auto px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-lg transition-colors"
          >
            Submit Another Brief
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden max-w-4xl mx-auto">
      
      {/* Stepper Top Bar */}
      <div className="bg-slate-900 px-6 py-4 text-white">
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold uppercase tracking-wider font-mono text-slate-300">
              Smart RFQ — STEP {step} OF 6
            </span>
          </div>
          <span className="text-xs text-sky-400 font-mono font-bold">
            {Math.round((step / 6) * 100)}% Completed
          </span>
        </div>

        {/* Step Indicators */}
        <div className="grid grid-cols-6 gap-1.5">
          {stepsList.map((s, idx) => {
            const stepNum = idx + 1;
            const isDone = stepNum < step;
            const isCurrent = stepNum === step;
            return (
              <div key={s.num} className="flex flex-col items-center">
                <div 
                  className={`h-1.5 w-full rounded-full transition-all ${
                    isDone ? 'bg-emerald-400' : isCurrent ? 'bg-[#0077C8]' : 'bg-slate-800'
                  }`}
                />
                <span className={`text-[10px] font-mono mt-1 hidden sm:block ${
                  isCurrent ? 'text-white font-bold' : isDone ? 'text-emerald-400' : 'text-slate-500'
                }`}>
                  {s.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Content Body */}
      <div className="p-6 sm:p-10">
        
        {/* STEP 01: Powering */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <span className="text-xs font-bold text-[#0077C8] uppercase tracking-wider font-mono">
                01 — APPLICATION SCOPE
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900 font-heading mt-1">
                What are you powering?
              </h3>
              <p className="text-sm text-slate-500">Select your facility type so we can match civil & DISCOM compliance.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { type: 'Home', title: 'Residential Home / Villa', desc: 'Rooftop PV for independent houses & apartments', icon: HomeIcon },
                { type: 'Business', title: 'Commercial Office / Retail', desc: 'Roof solar for business complexes & IT towers', icon: Building },
                { type: 'Industry', title: 'Manufacturing / Factory', desc: 'Megawatt scale HT rooftop or captive ground farm', icon: Factory },
                { type: 'Institution', title: 'Hospital / Institution', desc: 'Uninterrupted solar power for critical infrastructure', icon: GraduationCap }
              ].map((item) => {
                const Icon = item.icon;
                const isSelected = formData.powering === item.type;
                return (
                  <button
                    key={item.type}
                    type="button"
                    onClick={() => updateField('powering', item.type)}
                    className={`flex items-start gap-4 p-5 rounded-xl border text-left transition-all ${
                      isSelected 
                        ? 'border-[#0077C8] bg-sky-50/50 shadow-md ring-2 ring-[#0077C8]' 
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className={`p-3 rounded-lg ${isSelected ? 'bg-[#0077C8] text-white' : 'bg-slate-100 text-slate-600'}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-extrabold text-slate-900 text-base">{item.title}</div>
                      <div className="text-xs text-slate-500 mt-1">{item.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 02: Location */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <span className="text-xs font-bold text-[#0077C8] uppercase tracking-wider font-mono">
                02 — GEOGRAPHIC AUDIT
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900 font-heading mt-1">
                Where is your property located?
              </h3>
              <p className="text-sm text-slate-500">We use PIN location to cross-reference DISCOM grid regulations and irradiance data.</p>
            </div>

            <div className="space-y-4 max-w-md">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 font-mono">
                  PIN Code / Postal Code *
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={formData.pinCode}
                  onChange={(e) => updateField('pinCode', e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-base font-bold text-slate-900 focus:ring-2 focus:ring-[#0077C8] focus:outline-none"
                  placeholder="e.g. 500034"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 font-mono">
                  City & State / Landmark
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => updateField('location', e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-[#0077C8] focus:outline-none"
                  placeholder="e.g. Jubilee Hills, Hyderabad"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 03: Usage */}
        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <span className="text-xs font-bold text-[#0077C8] uppercase tracking-wider font-mono">
                03 — ENERGY CONSUMPTION
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900 font-heading mt-1">
                What is your average monthly electricity bill?
              </h3>
              <p className="text-sm text-slate-500">Helps compute optimal solar plant capacity to offset peak electricity slabs.</p>
            </div>

            <div className="max-w-xl space-y-6">
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 text-center">
                <span className="text-xs font-mono text-slate-500 block uppercase">SELECTED AVERAGE BILL</span>
                <span className="text-3xl sm:text-4xl font-black text-[#0077C8] font-heading">
                  ₹{formData.monthlyBill.toLocaleString('en-IN')} <span className="text-sm font-bold text-slate-500">/ month</span>
                </span>
              </div>

              <input
                type="range"
                min="3000"
                max="300000"
                step="2000"
                value={formData.monthlyBill}
                onChange={(e) => updateField('monthlyBill', Number(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0077C8]"
              />
              <div className="flex justify-between text-xs font-mono text-slate-400">
                <span>₹3,000</span>
                <span>₹100,000</span>
                <span>₹300,000+</span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 04: Property Details */}
        {step === 4 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <span className="text-xs font-bold text-[#0077C8] uppercase tracking-wider font-mono">
                04 — ROOF ARCHITECTURE
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900 font-heading mt-1">
                Roof & Structural Details
              </h3>
              <p className="text-sm text-slate-500">Crucial for selecting roof mounting clamps and civil load safety.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 font-mono">
                  Roof Structure Type
                </label>
                <select
                  value={formData.roofType}
                  onChange={(e) => updateField('roofType', e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-[#0077C8] focus:outline-none"
                >
                  <option value="Concrete Flat">Concrete Flat RCC Roof</option>
                  <option value="Metal Sheet">Trapezoidal Metal Sheet</option>
                  <option value="Sloped Tile">Sloped Clay Tile</option>
                  <option value="Ground Open Field">Ground Open Field</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 font-mono">
                  Estimated Roof Area
                </label>
                <select
                  value={formData.roofArea}
                  onChange={(e) => updateField('roofArea', e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-[#0077C8] focus:outline-none"
                >
                  <option value="500 - 1,000 sq ft">500 - 1,000 sq ft (3 to 8 kWp)</option>
                  <option value="1,000 - 2,500 sq ft">1,000 - 2,500 sq ft (8 to 25 kWp)</option>
                  <option value="2,500 - 10,000 sq ft">2,500 - 10,000 sq ft (25 to 100 kWp)</option>
                  <option value="10,000+ sq ft">10,000+ sq ft (100 kWp+)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* STEP 05: Requirement */}
        {step === 5 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <span className="text-xs font-bold text-[#0077C8] uppercase tracking-wider font-mono">
                05 — PROJECT REQUIREMENT
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900 font-heading mt-1">
                What type of engineering service do you need?
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
              {[
                'New Installation',
                'System Expansion',
                'O&M / Maintenance Audit',
                'Technical Consultation'
              ].map((req) => (
                <button
                  key={req}
                  type="button"
                  onClick={() => updateField('requirement', req)}
                  className={`p-4 rounded-xl border text-left font-bold text-sm transition-all ${
                    formData.requirement === req
                      ? 'border-[#0077C8] bg-sky-50 text-[#0077C8] shadow-sm ring-2 ring-[#0077C8]'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {req}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 06: Contact Details & "Your Solar Brief" Summary */}
        {step === 6 && (
          <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
            <div>
              <span className="text-xs font-bold text-[#0077C8] uppercase tracking-wider font-mono">
                06 — CONTACT DETAILS & BRIEF SUMMARY
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900 font-heading mt-1">
                Final Step: Confirm Your Contact Info
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Contact Fields */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1 font-mono">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-[#0077C8] focus:outline-none"
                    placeholder="John Doe"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1 font-mono">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-[#0077C8] focus:outline-none"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1 font-mono">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-[#0077C8] focus:outline-none"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1 font-mono">
                    Additional Project Notes (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => updateField('notes', e.target.value)}
                    className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg text-xs font-medium text-slate-900 focus:ring-2 focus:ring-[#0077C8] focus:outline-none"
                    placeholder="Specific roof constraints, battery backup requirements, timeline..."
                  />
                </div>
              </div>

              {/* YOUR SOLAR BRIEF Summary Card */}
              <div className="bg-slate-900 text-white rounded-xl p-6 shadow-inner space-y-4 font-mono text-xs border border-slate-800">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <span className="font-extrabold text-amber-400 uppercase tracking-widest font-heading text-sm">
                    YOUR SOLAR BRIEF
                  </span>
                  <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-sky-400">
                    VERIFIED DRAFT
                  </span>
                </div>

                <div className="space-y-2 text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-400">01 Facility Scope:</span>
                    <span className="font-bold text-white">{formData.powering}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">02 PIN Location:</span>
                    <span className="font-bold text-white">{formData.pinCode || 'Not specified'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">03 Monthly Bill:</span>
                    <span className="font-bold text-amber-400">₹{formData.monthlyBill.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">04 Roof Structure:</span>
                    <span className="font-bold text-white">{formData.roofType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">05 Roof Area:</span>
                    <span className="font-bold text-white">{formData.roofArea}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">06 Requirement:</span>
                    <span className="font-bold text-sky-400">{formData.requirement}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 font-sans">
                  By submitting, your brief will be assigned to a licensed LEO Solar civil & electrical engineer.
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#0077C8] hover:bg-[#005FA3] text-white font-extrabold text-xs rounded-lg uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>SUBMIT SOLAR BRIEF</span>
                </button>
              </div>

            </div>
          </form>
        )}

        {/* Stepper Navigation Buttons */}
        {step < 6 && (
          <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between items-center">
            <button
              type="button"
              onClick={handleBack}
              disabled={step === 1}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors ${
                step === 1 
                  ? 'text-slate-300 cursor-not-allowed' 
                  : 'text-slate-700 bg-slate-100 hover:bg-slate-200'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-2.5 bg-[#0077C8] hover:bg-[#005FA3] text-white text-xs font-extrabold rounded-lg shadow-sm transition-all transform hover:-translate-y-0.5 uppercase tracking-wider"
            >
              <span>Next Step</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
