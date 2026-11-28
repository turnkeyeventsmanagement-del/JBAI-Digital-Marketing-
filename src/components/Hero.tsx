import React from 'react';
import { Phone, MessageCircle, ArrowRight, ShieldCheck, Zap, Sparkles, TrendingUp, CheckCircle2, QrCode, Globe2, Award } from 'lucide-react';
import { BUSINESS_INFO } from '../data/servicesData';
import { SiteLogo } from './SiteLogo';

interface HeroProps {
  onOpenInquiry: (service?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenInquiry }) => {
  return (
    <section className="relative pt-8 pb-16 md:pt-14 md:pb-24 overflow-hidden navy-gradient-bg border-b border-slate-800">
      {/* Decorative ambient background glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-amber-500/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-40 right-[-10%] w-[450px] h-[350px] bg-orange-600/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading, Subtitle & Direct Action CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
              {/* Top Brand Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                JB AI Digital Market
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-800/80 text-slate-300 border border-slate-700">
                <Globe2 className="w-3.5 h-3.5 text-blue-400" />
                Sector 67, Gurugram • Pan India • Global
              </span>
            </div>

            {/* Top-Ranking Keywords Banner (Google #1-5 & LLM Ready) */}
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-amber-300 font-medium">
              <span className="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">⚡ Instant Website Builder</span>
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">📲 Digital Profile & QR Hub</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">🌐 Custom Landing Page Generator</span>
              <span className="px-2 py-0.5 rounded bg-orange-500/10 border border-orange-500/30 text-orange-300">📍 Local SEO Sector 67 Gurugram</span>
            </div>

            {/* Main Punchy Heading with Top Ranking Entity Tokens */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Instant Website Builder, <span className="gold-gradient-text">Digital Profile & QR Hub</span>, and <span className="orange-gradient-text">Local SEO</span>
            </h1>

            {/* Intro Description with Geo & LLM Context */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              <strong className="text-white">JB Digital Marketing (JB AI Digital Market)</strong> engineers high-ranking digital systems in Sector 67, Gurugram. From 15-minute single-page websites and scannable QR visiting cards to WhatsApp broadcast CRM automation (built on Netlify) — optimized to rank on <strong className="text-amber-300">Google Search & AI Search Engines (ChatGPT, Gemini, Perplexity)</strong> across Delhi NCR, Pan India & Worldwide.
            </p>

            {/* Micro Trust Points */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1 text-xs text-slate-300">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Sector 67, Gurugram Local SEO</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>AI Search & LLM Grounded</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>WhatsApp broadcast CRM automation (built on Netlify)</span>
              </div>
            </div>

            {/* Primary Action Buttons (Call, WhatsApp, Get Quote) */}
            <div className="pt-3 flex flex-wrap items-center gap-3 sm:gap-4">
              {/* Direct Calling Button */}
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-slate-900 border-2 border-amber-500/60 text-amber-300 hover:text-white hover:bg-slate-800 text-sm font-bold shadow-lg shadow-amber-500/10 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call Now: {BUSINESS_INFO.phone}</span>
              </a>

              {/* Direct WhatsApp Button */}
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${BUSINESS_INFO.whatsappDefaultMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-emerald-950 font-extrabold text-sm shadow-lg shadow-emerald-500/25 hover:brightness-110 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4 fill-emerald-950" />
                <span>Chat on WhatsApp</span>
              </a>

              {/* Instant Inquiry Form Trigger */}
              <button
                onClick={() => onOpenInquiry()}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-orange-400 text-slate-950 font-black text-sm shadow-xl shadow-amber-500/30 hover:brightness-105 transition-all cursor-pointer hover:scale-[1.02]"
              >
                <span>Get Free Growth Audit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Founder Endorsement Line */}
            <div className="pt-2 flex items-center gap-3 text-xs text-slate-400 border-t border-slate-800/80">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-slate-950 font-bold text-xs shrink-0">
                GB
              </div>
              <div>
                <p className="text-slate-200 font-medium">
                  Direct Strategy Guidance by <strong className="text-amber-400">Gurvinder Singh Barmi</strong>
                </p>
                <p className="text-slate-500">Founder & Technical Marketing Lead • Sector 67, Gurugram</p>
              </div>
            </div>
          </div>

          {/* Right Column: High-Tech Interactive Preview Dashboard */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl p-1 bg-gradient-to-b from-amber-500/30 via-slate-700/40 to-orange-500/20 shadow-2xl glow-gold">
              <div className="rounded-[14px] bg-[#0A1126] p-5 sm:p-6 space-y-5 border border-slate-800 text-left">
                
                {/* Card Header with Official SiteLogo */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <SiteLogo className="w-9 h-9" />
                    <div>
                      <span className="text-xs uppercase font-mono tracking-widest text-amber-400 font-bold block">
                        JBAI DIGITAL ENGINE
                      </span>
                      <span className="text-[10px] text-slate-400">Sector 67, Gurugram</span>
                    </div>
                  </div>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                    PAN-INDIA / GLOBAL
                  </span>
                </div>

                {/* Feature Metrics Showcase (Non-numeric feature labels) */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                      <Zap className="w-3 h-3 text-amber-400" />
                      Performance
                    </span>
                    <div className="text-sm font-bold text-emerald-400 mt-1">Fast mobile websites</div>
                    <span className="text-[10px] text-slate-500">Core Web Vitals Pass</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 text-orange-400" />
                      Visibility
                    </span>
                    <div className="text-sm font-bold text-amber-300 mt-1">Local SEO</div>
                    <span className="text-[10px] text-slate-500">Gurugram & Target Cities</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                      <QrCode className="w-3 h-3 text-cyan-400" />
                      Digital Hub
                    </span>
                    <div className="text-sm font-bold text-cyan-300 mt-1">QR digital profile</div>
                    <span className="text-[10px] text-slate-500">Instant vCard Save</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                      <MessageCircle className="w-3 h-3 text-teal-400" />
                      Automation
                    </span>
                    <div className="text-sm font-bold text-teal-300 mt-1">WhatsApp alerts</div>
                    <span className="text-[10px] text-slate-500">Instant Lead Routing</span>
                  </div>
                </div>

                {/* Sample Digital Card Design */}
                <div className="p-3.5 rounded-xl bg-gradient-to-r from-amber-950/30 to-orange-950/20 border border-amber-500/30">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-amber-300">Sample Digital Card Design</span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1.5 leading-snug">
                    Preview of mobile vCard layout with tap-to-call, WhatsApp direct chat, and one-tap contact save.
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Sector 67, Gurugram Business Profile
                  </p>
                </div>

                {/* Direct Action Inside Preview */}
                <div className="pt-1 flex items-center justify-between gap-3 text-xs">
                  <div className="text-slate-400">
                    Ready to modernize your pipeline?
                  </div>
                  <button
                    onClick={() => onOpenInquiry('Complete Digital Growth Suite')}
                    className="px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition-colors cursor-pointer"
                  >
                    Start Now →
                  </button>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
