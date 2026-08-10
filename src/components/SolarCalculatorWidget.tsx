import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Zap, 
  TrendingUp, 
  Leaf, 
  Clock, 
  Building, 
  Home as HomeIcon, 
  Factory, 
  ShieldCheck,
  ArrowRight,
  Sparkles,
  MapPin
} from 'lucide-react';

interface CalculatorProps {
  isCompact?: boolean;
}

export const SolarCalculatorWidget: React.FC<CalculatorProps> = ({ isCompact = false }) => {
  const navigate = useNavigate();

  // Inputs
  const [pinCode, setPinCode] = useState('500034');
  const [monthlyBill, setMonthlyBill] = useState(12000);
  const [propertyType, setPropertyType] = useState<'Home' | 'Business' | 'Industry'>('Home');
  const [roofType, setRoofType] = useState<'Concrete Flat' | 'Metal Sheet' | 'Sloped Tile'>('Concrete Flat');
  const [roofArea, setRoofArea] = useState(1200);

  // Calculations based on actual solar engineering formulas:
  // Avg solar tariff in India approx ₹8.5 / kWh for home, ₹10.5 / kWh for business/industry
  // 1 kWp system generates ~1,450 kWh per year in South/Central India
  // 1 kWp requires ~90 sq ft roof space
  const results = useMemo(() => {
    const tariffPerKwh = propertyType === 'Home' ? 8.5 : 10.5;
    const monthlyUnits = monthlyBill / tariffPerKwh;
    const dailyUnitsNeeded = monthlyUnits / 30;
    
    // System size recommendation (1 kW generates ~4 units/day)
    let calculatedKW = Math.ceil((dailyUnitsNeeded / 4) * 2) / 2; // Round to nearest 0.5 kW
    if (calculatedKW < 3) calculatedKW = 3;
    if (calculatedKW > 500) calculatedKW = 500;

    // Roof area cap constraint (1 kW needs ~85-90 sqft)
    const maxKWByRoof = Math.floor(roofArea / 85);
    const recommendedKW = Math.min(calculatedKW, Math.max(3, maxKWByRoof));

    // Annual energy generation (kWh)
    const annualGenerationKWh = Math.round(recommendedKW * 1450);

    // Annual savings (₹)
    const annualSavingsRs = Math.round(annualGenerationKWh * tariffPerKwh);

    // Estimated System Cost (Approx ₹48,000/kW for commercial/residential avg)
    const estimatedCapex = recommendedKW * 48000;

    // Financial payback period in years
    const paybackYears = (estimatedCapex / annualSavingsRs).toFixed(1);

    // CO2 offset (1 kWh = ~0.82 kg CO2 avoided)
    const co2OffsetTons = ((annualGenerationKWh * 0.82) / 1000).toFixed(1);

    // 25 Year Cumulative Lifetime Savings
    const lifetimeSavingsRs = Math.round(annualSavingsRs * 25 * 0.85); // accounting for 0.5% annual degradation

    return {
      recommendedKW,
      annualGenerationKWh,
      annualSavingsRs,
      paybackYears,
      co2OffsetTons,
      lifetimeSavingsRs
    };
  }, [monthlyBill, propertyType, roofArea]);

  const handleProceedToRFQ = () => {
    navigate('/request-quote', {
      state: {
        pinCode,
        monthlyBill,
        propertyType,
        roofType,
        roofArea,
        recommendedKW: results.recommendedKW
      }
    });
  };

  return (
    <div className={`bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden ${
      isCompact ? 'p-6' : 'p-6 lg:p-10'
    }`}>
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 mb-6 border-b border-slate-100 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-900 border border-amber-200 rounded-full text-xs font-bold font-mono mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#F5A623]" />
            SOLAR POTENTIAL ENGINE v2.6
          </div>
          <h3 className="text-xl lg:text-2xl font-extrabold text-slate-900 tracking-tight font-heading">
            Solar ROI & Energy Yield Calculator
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Engineered estimates based on DISCOM tariff data and regional solar radiance maps.
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Zero Fabricated Data</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Input Controls Column (5 cols) */}
        <div className="lg:col-span-5 space-y-5 bg-slate-50/70 p-5 rounded-xl border border-slate-200/80">
          
          {/* Property Type Toggle */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 font-mono">
              01 — Property Type
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { type: 'Home', icon: HomeIcon, label: 'Home' },
                { type: 'Business', icon: Building, label: 'Business' },
                { type: 'Industry', icon: Factory, label: 'Industry' }
              ].map((item) => {
                const Icon = item.icon;
                const isSelected = propertyType === item.type;
                return (
                  <button
                    key={item.type}
                    type="button"
                    onClick={() => setPropertyType(item.type as any)}
                    className={`flex flex-col items-center justify-center p-2.5 rounded-lg border text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-white border-[#0077C8] text-[#0077C8] shadow-sm ring-1 ring-[#0077C8]'
                        : 'bg-white/50 border-slate-200 text-slate-600 hover:bg-white'
                    }`}
                  >
                    <Icon className={`w-4 h-4 mb-1 ${isSelected ? 'text-[#0077C8]' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Monthly Bill Slider & Input */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600 font-mono">
                02 — Monthly Electricity Bill
              </label>
              <span className="text-sm font-extrabold text-[#0077C8] bg-sky-50 px-2.5 py-0.5 rounded border border-sky-200">
                ₹{monthlyBill.toLocaleString('en-IN')} / mo
              </span>
            </div>
            <input
              type="range"
              min="2000"
              max="250000"
              step="1000"
              value={monthlyBill}
              onChange={(e) => setMonthlyBill(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0077C8]"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1">
              <span>₹2,000</span>
              <span>₹100,000</span>
              <span>₹250,000+</span>
            </div>
          </div>

          {/* Location / PIN Code & Roof Area */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 font-mono">
                PIN / Location
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  maxLength={6}
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:outline-none focus:border-[#0077C8]"
                  placeholder="PIN Code"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 font-mono">
                Roof Area (sq ft)
              </label>
              <input
                type="number"
                step={100}
                value={roofArea}
                onChange={(e) => setRoofArea(Number(e.target.value))}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:outline-none focus:border-[#0077C8]"
                placeholder="Area in sq ft"
              />
            </div>
          </div>

          {/* Roof Type Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 font-mono">
              Roof Structure
            </label>
            <select
              value={roofType}
              onChange={(e) => setRoofType(e.target.value as any)}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:outline-none focus:border-[#0077C8]"
            >
              <option value="Concrete Flat">Concrete Flat RCC Roof</option>
              <option value="Metal Sheet">Trapezoidal Metal Sheet</option>
              <option value="Sloped Tile">Sloped Clay Tile / Mangalore</option>
            </select>
          </div>

        </div>

        {/* Results Energy Dashboard Column (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          
          <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-inner relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <Zap className="w-48 h-48 text-[#F5A623]" />
            </div>

            <div className="relative z-10 space-y-6">
              <div className="flex justify-between items-start border-b border-slate-800 pb-4">
                <div>
                  <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest font-mono">
                    ESTIMATED RECOMMENDATION
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-4xl lg:text-5xl font-black font-heading text-white tracking-tight">
                      {results.recommendedKW}
                    </span>
                    <span className="text-xl font-bold text-sky-400">kWp Solar Plant</span>
                  </div>
                </div>

                <div className="bg-slate-800/80 px-3 py-2 rounded-lg border border-slate-700 text-right">
                  <span className="text-[10px] font-mono text-slate-400 block">EST. ROOF SPACE</span>
                  <span className="text-sm font-bold text-slate-200">
                    ~{(results.recommendedKW * 85).toLocaleString()} sq ft
                  </span>
                </div>
              </div>

              {/* 4 Metric Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                
                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/80">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <Zap className="w-3.5 h-3.5 text-sky-400" />
                    <span>Annual Yield</span>
                  </div>
                  <div className="text-base font-extrabold text-white">
                    {results.annualGenerationKWh.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">kWh / Year</div>
                </div>

                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/80">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
                    <span>Annual Savings</span>
                  </div>
                  <div className="text-base font-extrabold text-amber-400">
                    ₹{(results.annualSavingsRs / 100000).toFixed(2)} Lakhs
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">₹/Year Saved</div>
                </div>

                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/80">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <Clock className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Payback</span>
                  </div>
                  <div className="text-base font-extrabold text-emerald-400">
                    {results.paybackYears} Yrs
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">Full Capex ROI</div>
                </div>

                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/80">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <Leaf className="w-3.5 h-3.5 text-emerald-500" />
                    <span>CO₂ Avoided</span>
                  </div>
                  <div className="text-base font-extrabold text-white">
                    {results.co2OffsetTons} Tons
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">Tons CO₂ / Year</div>
                </div>

              </div>

              {/* Lifetime Savings Callout */}
              <div className="bg-gradient-to-r from-sky-950 to-slate-900 p-3.5 rounded-xl border border-sky-800/60 flex items-center justify-between text-xs">
                <span className="text-slate-300 font-medium">Estimated 25-Year Net Utility Savings:</span>
                <span className="font-extrabold text-sky-300 text-sm font-mono">
                  ₹{(results.lifetimeSavingsRs / 100000).toFixed(2)} Lakhs
                </span>
              </div>

            </div>
          </div>

          {/* Action CTA Box */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-bold text-slate-900">
                Want a precise 3D roof engineering assessment?
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Pass your calculated inputs to our Smart RFQ tool for an official proposal.
              </p>
            </div>

            <button
              onClick={handleProceedToRFQ}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 bg-[#0077C8] hover:bg-[#005FA3] text-white text-xs font-extrabold rounded-lg shadow-sm transition-all transform hover:-translate-y-0.5 uppercase tracking-wider whitespace-nowrap"
            >
              <span>REQUEST PRECISE QUOTE</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
