import React, { useState } from 'react';
import { Calculator, TrendingUp, Sparkles, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/servicesData';

interface GrowthCalculatorProps {
  onOpenInquiry: (service?: string) => void;
}

export const GrowthCalculator: React.FC<GrowthCalculatorProps> = ({ onOpenInquiry }) => {
  const [currentLeads, setCurrentLeads] = useState<number>(25);
  const [monthlyVisitors, setMonthlyVisitors] = useState<number>(500);

  // Projections with JB Digital Marketing systems:
  // Typically 3.2x lead volume improvement through SEO + fast landing pages + Netlify CRM speed
  const projectedLeads = Math.round(currentLeads * 3.2 + (monthlyVisitors * 0.04));
  const additionalLeads = projectedLeads - currentLeads;
  const projectedConsultations = Math.round(projectedLeads * 0.45);

  return (
    <section id="growth-calculator" className="py-20 bg-[#070B19] relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Calculator className="w-3.5 h-3.5" />
            Lead & Inquiry Growth Simulator
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Calculate Your Lead Upside With <span className="gold-gradient-text">JB AI Systems</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            See how upgrading to high-converting SEO templates, Google 3-Pack rankings, and instant CRM broadcasts multiplies your monthly customer inquiries.
          </p>
        </div>

        {/* Calculator Body */}
        <div className="mt-12 max-w-4xl mx-auto rounded-3xl bg-gradient-to-b from-[#0F1733] to-[#0A0F22] border border-amber-500/30 p-6 sm:p-10 shadow-2xl glow-gold text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            
            {/* Input Sliders */}
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-200 mb-2">
                  <span>Current Monthly Calls / Inquiries:</span>
                  <span className="text-amber-400 text-sm font-mono">{currentLeads} Inquiries</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="200"
                  step="5"
                  value={currentLeads}
                  onChange={(e) => setCurrentLeads(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>5 (Starting out)</span>
                  <span>100</span>
                  <span>200+ (High volume)</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-slate-200 mb-2">
                  <span>Target Monthly Local Search Visitors:</span>
                  <span className="text-amber-400 text-sm font-mono">{monthlyVisitors} Visitors</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="5000"
                  step="100"
                  value={monthlyVisitors}
                  onChange={(e) => setMonthlyVisitors(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-orange-400"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>100 (Local Niche)</span>
                  <span>2,500 (City-Wide)</span>
                  <span>5,000+ (Pan India)</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300 space-y-1">
                <span className="text-amber-400 font-bold">Why the conversion jumps:</span>
                <p className="text-[11px] text-slate-400 leading-snug">
                  Fast sub-second load times keep 92% more visitors on page. Instant WhatsApp automated responses prevent prospects from calling your competitor.
                </p>
              </div>
            </div>

            {/* Projected Output Card */}
            <div className="p-6 rounded-2xl bg-[#060A16] border border-amber-500/40 text-center space-y-5">
              <span className="text-xs uppercase font-mono tracking-widest text-slate-400 font-semibold">
                Projected Monthly Impact
              </span>

              <div className="space-y-1">
                <div className="text-xs text-slate-400">Estimated Additional Monthly Leads</div>
                <div className="text-3xl sm:text-4xl font-black text-emerald-400 tracking-tight">
                  +{additionalLeads} Leads / Mo
                </div>
                <div className="text-[11px] text-emerald-400/90 font-medium">
                  ~{projectedConsultations} Booked Client Consultations
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-800 text-left">
                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Total Monthly Leads:</span>
                  <span className="text-lg font-bold text-amber-300">{projectedLeads} / mo</span>
                  <span className="text-[10px] text-emerald-400 block font-medium">High-intent inquiries</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Lead Response Speed:</span>
                  <span className="text-lg font-bold text-teal-300">&lt; 30 sec</span>
                  <span className="text-[10px] text-slate-500 block">via Netlify CRM</span>
                </div>
              </div>

              {/* Instant Action */}
              <div className="pt-2 space-y-2">
                <button
                  onClick={() => onOpenInquiry(`Growth System Inquiry (+${additionalLeads} Leads/Mo)`)}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-orange-400 text-slate-950 font-black text-xs sm:text-sm hover:brightness-105 transition-all shadow-lg shadow-amber-500/25 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>Inquire Now / Get Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center gap-4 text-xs pt-1">
                  <a
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    className="text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1"
                  >
                    <Phone className="w-3 h-3" />
                    Call {BUSINESS_INFO.phone}
                  </a>
                  <span className="text-slate-700">•</span>
                  <a
                    href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent(`Hi Gurvinder Ji, I want to Inquire Now and Get Quote for the JB AI Growth System (+${additionalLeads} leads/mo).`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
                  >
                    <MessageCircle className="w-3 h-3 fill-emerald-400" />
                    Get Quote on WhatsApp
                  </a>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
