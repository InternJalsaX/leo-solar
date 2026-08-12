import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { PillButton } from './ui/pill-button';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'subsidy' | 'commercial' | 'engineering' | 'financial';
}

const faqData: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'subsidy',
    question: 'How does the PM Surya Ghar ₹78,000 government subsidy work?',
    answer: 'Under the PM Surya Ghar Muft Bijli Yojana, residential rooftop solar systems receive direct bank transfer (DBT) subsidies: ₹30,000/kW for systems up to 2 kW, plus ₹18,000 for the 3rd kW. Systems 3 kW and larger receive the maximum subsidy cap of ₹78,000. Special category states receive an additional 10% subsidy. LEO Solar is an empanelled MNRE vendor that handles your portal registration and subsidy claim disbursement.'
  },
  {
    id: 'faq-2',
    category: 'subsidy',
    question: 'Can Group Housing Societies (GHS / RWA) claim solar subsidy?',
    answer: 'Yes! Group Housing Societies and Resident Welfare Associations receive ₹18,000 per kW for common facilities including EV charging stations, common area lighting, and elevator power, up to a maximum capacity of 500 kW (@ 3 kW per house).'
  },
  {
    id: 'faq-3',
    category: 'financial',
    question: 'What is the average payback period for a LEO Solar plant?',
    answer: 'For residential systems with government subsidy, payback is achieved in 2.8 to 3.4 years. For commercial & industrial facilities, utilizing 40% Section 32AC accelerated tax depreciation combined with utility DISCOM bill savings delivers full capex recovery within 3.0 to 3.5 years.'
  },
  {
    id: 'faq-4',
    category: 'commercial',
    question: 'How does 40% Section 32AC Accelerated Tax Depreciation work?',
    answer: 'Commercial and industrial companies can claim 40% tax depreciation on their solar power plant capex in Year 1. This reduces your corporate tax liability substantially, allowing corporate clients to offset up to 40% of their investment against taxable operating profits in the first year alone.'
  },
  {
    id: 'faq-5',
    category: 'engineering',
    question: 'What warranties and uptime SLAs does LEO Solar provide?',
    answer: 'Every LEO Solar plant is built with Tier-1 mono-PERC/TOPCon solar modules offering 25-year linear performance warranties (minimum 84.8% power output at year 25). We also supply 10-year multi-MPPT inverter warranties and guarantee 99.4% plant uptime monitored 24/7 via our SCADA telemetry console.'
  },
  {
    id: 'faq-6',
    category: 'engineering',
    question: 'Do you require roof drilling or structural alterations?',
    answer: 'For concrete RCC roofs, we use high-density concrete ballast blocks. For metal trapezoidal sheet roofs, we employ zero-penetration Klip-Lok aluminium mounting clamps. Both systems preserve structural roof waterproofing completely while withstanding coastal wind speeds up to 180 km/h.'
  }
];

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-24 bg-[#FFFFFF] text-slate-900 border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-sky-50 text-[#0077C8] border border-sky-200 rounded-full text-xs font-mono font-bold uppercase tracking-widest">
            <HelpCircle className="w-3.5 h-3.5 text-[#0077C8]" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-black font-heading text-slate-900 tracking-tight uppercase">
            Everything You Need To Know
          </h2>

          <p className="text-sm text-slate-600 font-normal">
            Clear, engineering-backed answers on subsidies, DISCOM net metering, corporate tax depreciation, and plant warranties.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqData.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen 
                    ? 'bg-slate-900 text-white border-slate-800 shadow-xl' 
                    : 'bg-white text-slate-900 border-slate-200 hover:border-slate-300 shadow-sm'
                }`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-6 text-left flex justify-between items-center gap-4 focus:outline-none select-none"
                  aria-expanded={isOpen}
                >
                  <span className={`text-lg font-extrabold font-heading ${isOpen ? 'text-white' : 'text-slate-900'}`}>
                    {faq.question}
                  </span>
                  <div className={`p-2 rounded-full transition-transform duration-300 ${
                    isOpen ? 'bg-[#0077C8] text-white rotate-180' : 'bg-slate-100 text-slate-600'
                  }`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-0 text-sm text-slate-300 leading-relaxed font-normal border-t border-slate-800/80 mt-2">
                    <p className="pt-4">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="space-y-1">
            <h3 className="text-xl font-extrabold text-slate-900 font-heading">
              Have a specific engineering or tariff question?
            </h3>
            <p className="text-xs text-slate-600 font-mono">
              Our licensed solar engineers are available for immediate consultation.
            </p>
          </div>

          <PillButton to="/request-quote" variant="filled" size="md">
            Ask Our Engineers
          </PillButton>
        </div>

      </div>
    </section>
  );
};
