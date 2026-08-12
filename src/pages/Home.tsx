import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowRight, 
  Star,
  Activity,
  Sparkles
} from 'lucide-react';
import { projectsData } from '../data/projectsData';
import { CaseStudyModal } from '../components/CaseStudyModal';
import AnimatedGradient from '../components/ui/animated-gradient';
import { PillButton } from '../components/ui/pill-button';
import { CtaCard } from '../components/ui/call-to-action-cta';
import { SubsidySection } from '../components/SubsidySection';
import { FaqSection } from '../components/FaqSection';
import { useLanguage } from '../context/LanguageContext';

export const Home: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [selectedProject, setSelectedProject] = useState<any>(null);

  // Section 05 Calculator State
  const [calcBill, setCalcBill] = useState<number>(15000);
  const [calcLocation, setCalcLocation] = useState<string>('Telangana / Hyderabad');
  const [calcRoofType, setCalcRoofType] = useState<string>('Concrete Flat RCC');
  const [calcRoofArea, setCalcRoofArea] = useState<number>(1500);
  const [calcTariff, setCalcTariff] = useState<number>(9.5);

  const calcResults = useMemo(() => {
    const monthlyUnits = calcBill / calcTariff;
    const dailyUnits = monthlyUnits / 30;
    let recKw = Math.ceil((dailyUnits / 4) * 2) / 2;
    if (recKw < 3) recKw = 3;
    if (recKw > 300) recKw = 300;
    const maxKwByArea = Math.floor(calcRoofArea / 85);
    const kwp = Math.min(recKw, Math.max(3, maxKwByArea));

    const annualKwh = Math.round(kwp * 1460);
    const annualSavings = Math.round(annualKwh * calcTariff);
    const capexEst = kwp * 48000;
    const payback = (capexEst / annualSavings).toFixed(1);
    const co2AvoidedTons = ((annualKwh * 0.82) / 1000).toFixed(1);
    const lifetimeSavings = Math.round(annualSavings * 25 * 0.85);

    return {
      kwp,
      annualKwh,
      annualSavings,
      payback,
      co2AvoidedTons,
      lifetimeSavings
    };
  }, [calcBill, calcTariff, calcRoofArea]);

  const handleLaunchRFQ = () => {
    navigate('/request-quote', {
      state: {
        monthlyBill: calcBill,
        location: calcLocation,
        roofType: calcRoofType,
        roofArea: calcRoofArea,
        tariff: calcTariff,
        recommendedKW: calcResults.kwp
      }
    });
  };

  return (
    <div className="bg-[#FFFFFF] text-slate-900 overflow-hidden font-sans">

      {/* ================================================== */}
      {/* SECTION 01 — HERO (Dark #090606 Base with WebGL Blue) */}
      {/* ================================================== */}
      <section className="relative min-h-[90vh] bg-[#090606] text-white pt-8 pb-20 lg:pt-16 lg:pb-32 overflow-hidden border-b border-slate-800">
        
        {/* Sophisticated WebGL Blue Gradient Background Effect */}
        <AnimatedGradient
          config={{
            preset: "custom",
            color1: "#0A192F",
            color2: "#0077C8",
            color3: "#0284C7",
            speed: 18,
            swirl: 40,
            distortion: 8,
            softness: 85
          }}
          noise={{ opacity: 0.05, scale: 1 }}
          style={{ opacity: 0.55, zIndex: 0 }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* LEFT / CENTER — Animated Hero Headline (Slide-in from Left) */}
            <div className="lg:col-span-7 space-y-8 animate-slide-in-left">
              
              {/* Uppercase Eyebrow */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-sky-950/70 border border-sky-800/60 rounded-full text-xs font-mono font-bold text-[#38BDF8] tracking-widest uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>{t('hero.eyebrow')}</span>
              </div>

              {/* Massive Responsive Editorial Headline with Slide-in Effect */}
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black font-heading tracking-tight leading-[0.95] text-white uppercase">
                {t('hero.titleLine1')} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] via-sky-300 to-white">
                  {t('hero.titleLine2')}
                </span> <br />
                {t('hero.titleLine3')}
              </h1>

              {/* Supporting Paragraph */}
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl font-normal">
                {t('hero.subtitle')}
              </p>

              {/* Dual Responsive CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <PillButton to="/request-quote" variant="filled" size="lg">
                  {t('hero.ctaPrimary')}
                </PillButton>

                <PillButton to="/calculator" variant="dark-outline" size="lg">
                  {t('hero.ctaSecondary')}
                </PillButton>
              </div>

              {/* Refined Keyword Badges (No Neon) */}
              <div className="pt-8 border-t border-slate-800/80 flex flex-wrap items-center gap-6 text-xs font-mono font-bold tracking-widest text-slate-400 uppercase">
                <span className="text-[#38BDF8]">SOLAR</span> • 
                <span>INTELLIGENCE</span> • 
                <span className="text-[#38BDF8]">SAVINGS</span> • 
                <span>ENERGY</span> • 
                <span className="text-slate-300">TECHNOLOGY</span>
              </div>

            </div>

            {/* RIGHT — High-Resolution Pure Solar Array Image (No Text Overlay) */}
            <div className="lg:col-span-5 relative animate-slide-in-up">
              <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl group">
                <img
                  src="/solar-hero-blue.jpg"
                  alt="LEO Solar Industrial Array"
                  className="w-full h-[520px] sm:h-[580px] object-cover object-center group-hover:scale-105 transition-transform duration-1000 brightness-110 contrast-105"
                />
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ================================================== */}
      {/* SECTION 02 — TRUST / NUMBERS (Horizontal Editorial)*/}
      {/* ================================================== */}
      <section className="py-16 bg-[#FFFFFF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            
            <div className="pt-4 md:pt-0 md:px-6 space-y-1">
              <div className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-slate-900">
                12+
              </div>
              <div className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-500 font-mono">
                Years of Experience
              </div>
            </div>

            <div className="pt-4 md:pt-0 md:px-6 space-y-1">
              <div className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-[#0077C8]">
                28+ MW
              </div>
              <div className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-500 font-mono">
                {t('metrics.deployed')}
              </div>
            </div>

            <div className="pt-4 md:pt-0 md:px-6 space-y-1">
              <div className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-slate-900">
                3,400+
              </div>
              <div className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-500 font-mono">
                {t('metrics.annualKwh')}
              </div>
            </div>

            <div className="pt-4 md:pt-0 md:px-6 space-y-1">
              <div className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-[#0077C8]">
                82%
              </div>
              <div className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-500 font-mono">
                {t('metrics.discom')}
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ================================================== */}
      {/* SECTION 03 — INTRODUCTION (Asymmetric Editorial)   */}
      {/* ================================================== */}
      <section className="py-24 bg-[#FFFFFF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Headline & Magazine Copy */}
            <div className="lg:col-span-6 space-y-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0077C8] font-mono">
                03 — THE LEO PEDIGREE
              </span>
              <h2 className="text-4xl sm:text-5xl font-black font-heading text-slate-900 tracking-tight leading-[1.08] uppercase">
                We Build Energy Independence For Legacy Facilities.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed font-normal">
                Conventional installers sell off-the-shelf panels. LEO Solar operates as a precision EPC firm combining 3D LiDAR roof shade modeling, custom structural load calculations, and high-voltage DISCOM grid synchronization. Every kilowatt installed is engineered to deliver guaranteed financial return.
              </p>
              <div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-extrabold text-[#0077C8] hover:text-[#005FA3] uppercase tracking-widest font-mono border-b-2 border-[#0077C8] pb-1 transition-all"
                >
                  <span>Read Corporate Engineering Pedigree</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Large Solar Photograph */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-2xl group">
                <img
                  src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=1200&q=80"
                  alt="LEO Solar Industrial Rooftop Infrastructure"
                  className="w-full h-[460px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-slate-200 shadow-lg flex items-center justify-between">
                  <div className="text-xs font-mono">
                    <span className="font-bold text-slate-900 block">Hyderabad Industrial Park 450 kWp</span>
                    <span className="text-slate-500 block">Zero Roof Penetration Mounting</span>
                  </div>
                  <span className="text-xs font-bold font-mono text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">
                    Active Telemetry
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ================================================== */}
      {/* SECTION 04 — SOLAR INTELLIGENCE (Large Dark UI)    */}
      {/* ================================================== */}
      <section className="py-24 bg-[#090606] text-white border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          
          <div className="max-w-2xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#38BDF8] font-mono">
              04 — SOLAR INTELLIGENCE ENGINE
            </span>
            <h2 className="text-4xl sm:text-5xl font-black font-heading text-white tracking-tight uppercase">
              Real-Time Telemetry & Smart Power Analytics
            </h2>
            <p className="text-sm text-slate-300 font-normal">
              Every LEO installation links directly to our 24/7 IoT monitoring telemetry console, tracking array string output, weather radiance, and grid export in real time.
            </p>
          </div>

          {/* Dominant Visual with Overlaid Data Cards */}
          <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 p-6 lg:p-12">
            <img
              src="https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&w=1400&q=80"
              alt="Solar Plant Telemetry Control"
              className="w-full h-[400px] lg:h-[500px] object-cover rounded-2xl opacity-40 brightness-75"
            />

            {/* Overlaid Energy Monitoring UI Data Cards */}
            <div className="absolute inset-6 lg:inset-12 flex flex-col justify-between pointer-events-none">
              
              <div className="flex flex-wrap gap-4 justify-between items-start pointer-events-auto">
                {/* Data Card 1: Energy Generated */}
                <div className="bg-[#090606]/95 backdrop-blur-md p-5 rounded-2xl border border-slate-800 shadow-2xl space-y-1">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                    ENERGY GENERATED TODAY
                  </span>
                  <div className="text-3xl font-black font-heading text-[#38BDF8]">
                    24.8 MWh
                  </div>
                  <div className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>+14.2% Above Baseline</span>
                  </div>
                </div>

                {/* Data Card 2: Monthly Savings */}
                <div className="bg-[#090606]/95 backdrop-blur-md p-5 rounded-2xl border border-slate-800 shadow-2xl space-y-1">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                    MONTHLY UTILITY SAVINGS
                  </span>
                  <div className="text-3xl font-black font-heading text-white">
                    ₹18,420 / day
                  </div>
                  <div className="text-[10px] font-mono text-slate-400">DISCOM Grid Export Active</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 justify-between items-end pointer-events-auto">
                {/* Data Card 3: CO2 Reduced */}
                <div className="bg-[#090606]/95 backdrop-blur-md p-5 rounded-2xl border border-slate-800 shadow-2xl space-y-1">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                    CO₂ REDUCED THIS MONTH
                  </span>
                  <div className="text-3xl font-black font-heading text-emerald-400">
                    18.7 TONNES
                  </div>
                  <div className="text-[10px] font-mono text-slate-400">Equivalent to 840 Trees Planted</div>
                </div>

                <div className="bg-[#0077C8] text-white p-4 rounded-2xl font-mono text-xs font-black uppercase tracking-wider flex items-center gap-2">
                  <Activity className="w-4 h-4 text-white" />
                  <span>SCADA TELEMETRY ACTIVE</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>


      {/* ================================================== */}
      {/* SECTION 05 — ENERGY CALCULATOR (Dark Panel & Blue) */}
      {/* ================================================== */}
      <section className="py-24 bg-[#090606] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#38BDF8] font-mono">
              {t('calc.eyebrow')}
            </span>
            <h2 className="text-4xl sm:text-5xl font-black font-heading text-white tracking-tight uppercase">
              {t('calc.title')}
            </h2>
          </div>

          {/* Premium Dark Calculator Interface Panel */}
          <div className="bg-[#120E0E] rounded-3xl border border-slate-800 p-6 lg:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* INPUTS COLUMN (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Monthly Electricity Bill Slider */}
              <div className="space-y-3 bg-[#1A1414] p-6 rounded-2xl border border-slate-800">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                    Monthly Electricity Bill
                  </label>
                  <span className="text-lg font-black font-mono text-[#38BDF8]">
                    ₹{calcBill.toLocaleString('en-IN')} / mo
                  </span>
                </div>
                <input
                  type="range"
                  min="3000"
                  max="300000"
                  step="1000"
                  value={calcBill}
                  onChange={(e) => setCalcBill(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#0077C8]"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>₹3,000</span>
                  <span>₹150,000</span>
                  <span>₹300,000+</span>
                </div>
              </div>

              {/* Location Select & Roof Area Input */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2 bg-[#1A1414] p-4 rounded-2xl border border-slate-800">
                  <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
                    Location / Region
                  </label>
                  <select
                    value={calcLocation}
                    onChange={(e) => setCalcLocation(e.target.value)}
                    className="w-full bg-[#090606] border border-slate-700 text-white rounded-xl p-3 text-xs font-bold focus:outline-none focus:border-[#0077C8]"
                  >
                    <option value="Telangana / Hyderabad">Telangana / Hyderabad</option>
                    <option value="Andhra Pradesh / Vizag">Andhra Pradesh / Vizag</option>
                    <option value="Karnataka / Bengaluru">Karnataka / Bengaluru</option>
                    <option value="Maharashtra / Mumbai">Maharashtra / Mumbai</option>
                  </select>
                </div>

                <div className="space-y-2 bg-[#1A1414] p-4 rounded-2xl border border-slate-800">
                  <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
                    Available Roof Area (sq ft)
                  </label>
                  <input
                    type="number"
                    step={100}
                    value={calcRoofArea}
                    onChange={(e) => setCalcRoofArea(Number(e.target.value))}
                    className="w-full bg-[#090606] border border-slate-700 text-white rounded-xl p-3 text-xs font-bold focus:outline-none focus:border-[#0077C8]"
                  />
                </div>
              </div>

              {/* Roof Type & Tariff Select */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2 bg-[#1A1414] p-4 rounded-2xl border border-slate-800">
                  <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
                    Roof Type
                  </label>
                  <select
                    value={calcRoofType}
                    onChange={(e) => setCalcRoofType(e.target.value)}
                    className="w-full bg-[#090606] border border-slate-700 text-white rounded-xl p-3 text-xs font-bold focus:outline-none focus:border-[#0077C8]"
                  >
                    <option value="Concrete Flat RCC">Concrete Flat RCC</option>
                    <option value="Trapezoidal Metal Sheet">Trapezoidal Metal Sheet</option>
                    <option value="Sloped Tile Structure">Sloped Tile Structure</option>
                  </select>
                </div>

                <div className="space-y-2 bg-[#1A1414] p-4 rounded-2xl border border-slate-800">
                  <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
                    Utility Tariff (₹ / kWh)
                  </label>
                  <input
                    type="number"
                    step={0.5}
                    value={calcTariff}
                    onChange={(e) => setCalcTariff(Number(e.target.value))}
                    className="w-full bg-[#090606] border border-slate-700 text-white rounded-xl p-3 text-xs font-bold focus:outline-none focus:border-[#0077C8]"
                  />
                </div>
              </div>

            </div>

            {/* RESULTS DASHBOARD COLUMN (6 cols) */}
            <div className="lg:col-span-6 bg-[#1A1414] rounded-2xl border border-slate-800 p-6 lg:p-8 flex flex-col justify-between space-y-6">
              
              <div className="space-y-6">
                
                {/* Recommended System Size Banner */}
                <div className="flex justify-between items-center pb-6 border-b border-slate-800">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#38BDF8] uppercase tracking-widest block">
                      RECOMMENDED SYSTEM SIZE
                    </span>
                    <div className="text-4xl sm:text-5xl font-black font-heading text-white tracking-tight mt-1">
                      {calcResults.kwp} <span className="text-2xl font-bold text-[#38BDF8]">kWp</span>
                    </div>
                  </div>
                  <div className="text-right font-mono">
                    <span className="text-[10px] text-slate-400 block">EST. ROOF SPACE</span>
                    <span className="text-sm font-bold text-slate-200">
                      ~{(calcResults.kwp * 85).toLocaleString()} sq ft
                    </span>
                  </div>
                </div>

                {/* 4 Metric Cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#090606] p-4 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-[10px] font-mono text-slate-400 uppercase block">Annual Generation</span>
                    <div className="text-xl font-bold text-white font-heading">
                      {calcResults.annualKwh.toLocaleString()} <span className="text-xs text-slate-400">kWh</span>
                    </div>
                  </div>

                  <div className="bg-[#090606] p-4 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-[10px] font-mono text-slate-400 uppercase block">Annual Savings</span>
                    <div className="text-xl font-bold text-[#38BDF8] font-heading">
                      ₹{(calcResults.annualSavings / 100000).toFixed(2)} Lakhs
                    </div>
                  </div>

                  <div className="bg-[#090606] p-4 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-[10px] font-mono text-slate-400 uppercase block">Payback Period</span>
                    <div className="text-xl font-bold text-emerald-400 font-heading">
                      {calcResults.payback} Years
                    </div>
                  </div>

                  <div className="bg-[#090606] p-4 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-[10px] font-mono text-slate-400 uppercase block">CO₂ Reduction</span>
                    <div className="text-xl font-bold text-white font-heading">
                      {calcResults.co2AvoidedTons} Tons/yr
                    </div>
                  </div>
                </div>

                {/* 25-Year Cumulative Savings Pill */}
                <div className="bg-[#090606] p-4 rounded-xl border border-slate-800 flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-400">25-Year Net Utility Savings:</span>
                  <span className="text-base font-extrabold text-[#38BDF8]">
                    ₹{(calcResults.lifetimeSavings / 100000).toFixed(2)} Lakhs
                  </span>
                </div>

              </div>

              {/* Strong Action Button */}
              <PillButton
                onClick={handleLaunchRFQ}
                variant="filled"
                size="lg"
                className="w-full justify-center"
              >
                Get My Solar Assessment
              </PillButton>

            </div>

          </div>

        </div>
      </section>

      {/* ================================================== */}
      {/* SECTION 05.5 — PM SURYA GHAR GOVERNMENT SUBSIDY   */}
      {/* ================================================== */}
      <SubsidySection />


      {/* ================================================== */}
      {/* SECTION 06 — BENEFITS (Asymmetric Editorial Blocks) */}
      {/* ================================================== */}
      <section className="py-24 bg-[#FFFFFF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0077C8] font-mono">
              {t('benefits.eyebrow')}
            </span>
            <h2 className="text-4xl sm:text-5xl font-black font-heading text-slate-900 tracking-tight uppercase">
              {t('benefits.title')}
            </h2>
          </div>

          <div className="space-y-16">
            
            {/* Block 1: Lower Electricity Costs */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-4">
                <span className="text-xs font-mono font-bold text-[#0077C8] uppercase">06.1 / FINANCIAL</span>
                <h3 className="text-3xl font-extrabold font-heading text-slate-900">
                  {t('benefits.b1Title')}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {t('benefits.b1Desc')}
                </p>
              </div>
              <div className="lg:col-span-6">
                <img
                  src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1000&q=80"
                  alt="Lower electricity costs"
                  className="w-full h-[320px] object-cover rounded-3xl border border-slate-200 shadow-md"
                />
              </div>
            </div>

            {/* Block 2: Energy Independence */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1">
                <img
                  src="https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&w=1000&q=80"
                  alt="Energy Independence"
                  className="w-full h-[320px] object-cover rounded-3xl border border-slate-200 shadow-md"
                />
              </div>
              <div className="lg:col-span-6 order-1 lg:order-2 space-y-4">
                <span className="text-xs font-mono font-bold text-[#0077C8] uppercase">06.2 / RELIABILITY</span>
                <h3 className="text-3xl font-extrabold font-heading text-slate-900">
                  {t('benefits.b2Title')}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {t('benefits.b2Desc')}
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* ================================================== */}
      {/* SECTION 07 — HOW IT WORKS (Large Numbered Motion)  */}
      {/* ================================================== */}
      <section className="py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0077C8] font-mono">
              {t('process.eyebrow')}
            </span>
            <h2 className="text-4xl sm:text-5xl font-black font-heading text-slate-900 tracking-tight uppercase">
              {t('process.title')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Assess',
                desc: '3D LiDAR drone roof shade audit & electrical load study.'
              },
              {
                step: '02',
                title: 'Design',
                desc: 'Custom CAD string layout & DISCOM net-metering approvals.'
              },
              {
                step: '03',
                title: 'Install',
                desc: 'Zero-penetration structural installation by certified engineers.'
              },
              {
                step: '04',
                title: 'Generate',
                desc: 'Live SCADA commissioning & 24/7 telemetry performance SLA.'
              }
            ].map((st, idx) => (
              <div 
                key={idx} 
                className="bg-white p-8 rounded-3xl border border-slate-200 space-y-4 shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="text-5xl font-black font-heading text-[#0077C8] group-hover:scale-110 transition-transform">
                  {st.step}
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 font-heading">
                  {st.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ================================================== */}
      {/* SECTION 08 — PROJECTS (Asymmetric Editorial Gallery)*/}
      {/* ================================================== */}
      <section className="py-24 bg-[#FFFFFF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0077C8] font-mono">
                08 — FEATURED PORTFOLIO
              </span>
              <h2 className="text-4xl sm:text-5xl font-black font-heading text-slate-900 tracking-tight uppercase">
                Selected Infrastructure Case Studies
              </h2>
            </div>

            <Link
              to="/projects"
              className="flex items-center gap-2 text-xs font-extrabold text-[#0077C8] hover:underline uppercase tracking-wider font-mono"
            >
              <span>View All Commissioned Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Asymmetric Photographic Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Project 1 (Large 7 cols) */}
            <div 
              onClick={() => setSelectedProject(projectsData[0])}
              className="md:col-span-7 bg-[#090606] text-white rounded-3xl overflow-hidden cursor-pointer group shadow-2xl relative"
            >
              <img
                src={projectsData[0].image}
                alt={projectsData[0].title}
                className="w-full h-[420px] object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090606] via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <span className="text-[10px] font-mono font-bold text-[#38BDF8] bg-sky-950/80 px-2.5 py-1 rounded border border-sky-800 uppercase">
                  {projectsData[0].capacity} System
                </span>
                <h3 className="text-2xl font-extrabold font-heading text-white">
                  {projectsData[0].title}
                </h3>
                <div className="flex justify-between items-center text-xs font-mono text-slate-300 pt-2 border-t border-slate-800">
                  <span>{projectsData[0].location}</span>
                  <span className="text-emerald-400 font-bold">{projectsData[0].annualSavings} / yr</span>
                </div>
              </div>
            </div>

            {/* Project 2 (5 cols) */}
            <div 
              onClick={() => setSelectedProject(projectsData[1])}
              className="md:col-span-5 bg-[#090606] text-white rounded-3xl overflow-hidden cursor-pointer group shadow-2xl relative"
            >
              <img
                src={projectsData[1].image}
                alt={projectsData[1].title}
                className="w-full h-[420px] object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090606] via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <span className="text-[10px] font-mono font-bold text-[#38BDF8] bg-sky-950/80 px-2.5 py-1 rounded border border-sky-800 uppercase">
                  {projectsData[1].capacity} System
                </span>
                <h3 className="text-xl font-extrabold font-heading text-white">
                  {projectsData[1].title}
                </h3>
                <div className="flex justify-between items-center text-xs font-mono text-slate-300 pt-2 border-t border-slate-800">
                  <span>{projectsData[1].location}</span>
                  <span className="text-emerald-400 font-bold">{projectsData[1].annualSavings} / yr</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* ================================================== */}
      {/* SECTION 09 — TESTIMONIAL / TRUST (Dark Editorial)  */}
      {/* ================================================== */}
      <section className="py-24 bg-[#090606] text-white border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          
          <span className="text-xs font-bold uppercase tracking-widest text-[#38BDF8] font-mono">
            {t('testimonial.eyebrow')}
          </span>

          <div className="flex justify-center text-[#38BDF8] gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-[#38BDF8]" />
            ))}
          </div>

          <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-light italic font-heading text-slate-100 leading-relaxed">
            {t('testimonial.quote')}
          </blockquote>

          <div className="space-y-1">
            <div className="text-lg font-black text-white font-heading">{t('testimonial.author')}</div>
            <div className="text-xs text-slate-400 font-mono">{t('testimonial.role')}</div>
            <div className="text-xs font-bold text-[#38BDF8] font-mono pt-1">
              {t('testimonial.savings')}
            </div>
          </div>

        </div>
      </section>

      {/* ================================================== */}
      {/* SECTION 09.5 — FREQUENTLY ASKED QUESTIONS        */}
      {/* ================================================== */}
      <FaqSection />


      {/* ================================================== */}
      {/* SECTION 10 — FINAL CTA CARD COMPONENT             */}
      {/* ================================================== */}
      <section className="py-24 bg-[#090606] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <CtaCard
            title={t('finalCta.title')}
            description={t('finalCta.desc')}
            buttonText={t('cta.freeAssessment')}
            inputPlaceholder="Enter your email address..."
            imageSrc="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1400&q=80"
            onButtonClick={(email) => {
              navigate('/request-quote', { state: { userEmail: email } });
            }}
          />
        </div>
      </section>

      {/* Case Study Detail Modal */}
      <CaseStudyModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />

    </div>
  );
};
