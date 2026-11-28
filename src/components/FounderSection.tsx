import React from 'react';
import { Phone, MessageCircle, MapPin, Globe, ShieldCheck, Mail, Clock, Award, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/servicesData';

interface FounderSectionProps {
  onOpenInquiry: () => void;
}

export const FounderSection: React.FC<FounderSectionProps> = ({ onOpenInquiry }) => {
  return (
    <section id="founder" className="py-20 bg-[#090F24] relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Award className="w-3.5 h-3.5" />
            Leadership & Vision
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Meet the Founder: <span className="gold-gradient-text">{BUSINESS_INFO.founder}</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            The visionary behind JB Digital Marketing (JB AI Digital Market) bridging technical engineering with measurable commercial marketing.
          </p>
        </div>

        {/* Founder Card & Bio */}
        <div className="mt-12 rounded-3xl bg-gradient-to-b from-[#0D1533] via-[#090F24] to-[#070B19] border border-amber-500/30 p-6 sm:p-10 shadow-2xl glow-gold text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left: Founder Avatar / Monogram Profile */}
            <div className="lg:col-span-4 flex flex-col items-center text-center space-y-4">
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-3xl bg-gradient-to-tr from-amber-400 via-amber-500 to-orange-500 p-1 shadow-2xl shadow-amber-500/30 glow-gold">
                <div className="w-full h-full rounded-[22px] bg-[#080E24] flex flex-col items-center justify-center p-4">
                  <div className="text-5xl sm:text-6xl font-black text-amber-400 tracking-tighter">
                    GSB
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mt-2">
                    Gurvinder Singh Barmi
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="text-xl font-extrabold text-white">
                  {BUSINESS_INFO.founder}
                </h3>
                <p className="text-xs text-amber-400 font-semibold">
                  Founder & Technical Marketing Lead
                </p>
                <p className="text-xs text-slate-400">
                  JB Digital Marketing (JB AI Digital Market)
                </p>
              </div>

              {/* Verified Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Verified Technical Strategist</span>
              </div>
            </div>

            {/* Right: Personal Message & Operating Philosophy */}
            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-3">
                <h4 className="text-lg sm:text-xl font-bold text-white">
                  "Most agencies sell empty vanity impressions. We engineer real phone calls, qualified leads, and measurable revenue."
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Namaste and welcome. I founded <strong>JB Digital Marketing (JB AI Digital Market)</strong> right here in <strong>Sector 67, Gurugram</strong> with a clear principle: modern business owners don't need confusing agency buzzwords — they need fast websites that never crash, Google Maps rank dominance so local customers call them first, smart QR profiles that replace outdated paper cards, and automated Netlify CRM triggers so no hot inquiry slips through the cracks.
                </p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Whether you are a growing enterprise in Gurugram & Delhi NCR, a manufacturer shipping across Pan India, or an international brand seeking global clientele, our technical systems are engineered to scale your bottom line.
                </p>
              </div>

              {/* Core Strengths */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-200">
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Direct founder attention on every campaign</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Lightweight tech (Zero costly server bloat)</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Instant WhatsApp notifications on new leads</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Ethical White-Hat SEO & Schema integration</span>
                </div>
              </div>

              {/* Direct Founder Coordinates Grid */}
              <div className="pt-2 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="p-3 rounded-xl bg-slate-900 border border-slate-700/80 hover:border-amber-400 flex items-center gap-3 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-amber-500/15 text-amber-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-medium">Direct Phone Call</span>
                    <span className="text-xs sm:text-sm font-bold text-white group-hover:text-amber-300">
                      {BUSINESS_INFO.phone}
                    </span>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent(`Hello Gurvinder Ji, I want to discuss business growth with you directly.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-900 border border-slate-700/80 hover:border-emerald-400 flex items-center gap-3 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-emerald-500/15 text-emerald-400">
                    <MessageCircle className="w-4 h-4 fill-emerald-400" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-medium">Direct WhatsApp</span>
                    <span className="text-xs sm:text-sm font-bold text-white group-hover:text-emerald-300">
                      {BUSINESS_INFO.whatsapp}
                    </span>
                  </div>
                </a>
              </div>

              {/* Action */}
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  onClick={onOpenInquiry}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-black text-xs sm:text-sm shadow-lg shadow-amber-500/20 hover:brightness-105 transition-all cursor-pointer"
                >
                  Schedule 1-on-1 Consultation
                </button>
                <span className="text-xs text-slate-400">
                  Headquartered in Sector 67, Gurugram • Serving Worldwide
                </span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
