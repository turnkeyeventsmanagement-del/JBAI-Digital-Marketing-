import React from 'react';
import { Palette, Sparkles, FileText, CheckCircle2, ArrowRight, Image as ImageIcon, Flame, Megaphone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/servicesData';

interface CreativeSectionProps {
  onOpenInquiry: (service?: string) => void;
}

export const CreativeSection: React.FC<CreativeSectionProps> = ({ onOpenInquiry }) => {
  const creativeShowcases = [
    {
      title: "Commercial Posters & Festival Flyers",
      tool: "Canva Pro & GenAI Workflows",
      desc: "Retina-ready high resolution festival greetings, sale launch posters, and promotional event graphics ready for WhatsApp status, print standees, and social feeds.",
      specs: "1080x1080 Square • 1080x1920 Story • 300 DPI Print PDF"
    },
    {
      title: "GenAI Product Photoshoots & Mockups",
      tool: "Hyper-realistic Synthetic Backgrounds",
      desc: "Eliminate expensive studio rentals. We generate commercial-grade studio backdrops, product settings, and human models tailored for Indian and global audiences.",
      specs: "4K Resolution • E-commerce Ready • Global Aesthetics"
    },
    {
      title: "High-Ranking SEO Keywords & Copy",
      tool: "Search Intent & Topical Clusters",
      desc: "Buyer-intent keyword mapping, meta title & description engineering, and authoritative articles written to rank #1 on Google and convert clicks into paying leads.",
      specs: "Semantic Schema • Natural Language Optimization • 0% AI Fluff"
    }
  ];

  return (
    <section id="creative" className="py-20 bg-[#090F24] relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <Palette className="w-3.5 h-3.5 text-rose-400" />
            Branding & Creative Solutions
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Stop Relying on Dull Templates: <span className="gold-gradient-text">Canva Pro & GenAI Visuals</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Elevate your brand perception with custom-tailored visual assets and authoritative SEO content that makes clients trust you before they even dial your number.
          </p>
        </div>

        {/* 3 Showcase Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
          {creativeShowcases.map((card, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-gradient-to-b from-slate-900/90 to-[#0C142E] border border-slate-800 p-6 flex flex-col justify-between hover:border-amber-500/50 transition-all text-left group hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/10"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-slate-800 text-amber-300 font-semibold border border-slate-700">
                    {card.tool}
                  </span>
                  <Sparkles className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform" />
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                  {card.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {card.desc}
                </p>

                <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80 text-[11px] text-slate-400 font-mono">
                  <span className="text-amber-400 font-semibold">Specs: </span>
                  {card.specs}
                </div>
              </div>

              <div className="pt-6 mt-4 border-t border-slate-800/80 flex items-center justify-between">
                <button
                  onClick={() => onOpenInquiry(card.title)}
                  className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>Request Creative Sample</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent(`Hi Gurvinder Ji, I want to see creative design and flyer samples from JB Digital Marketing.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-emerald-400 hover:underline"
                >
                  WhatsApp Samples
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Content Strategy Breakdown Checklist */}
        <div className="mt-12 rounded-2xl bg-[#060A17] border border-slate-800 p-6 sm:p-8 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-4 h-4" />
                High-Impact Organic Search Engine Copywriting
              </span>
              <h3 className="text-2xl font-bold text-white">
                How Our Content & SEO Strategy Ranks You Above Competitors
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Generic blog posts don't produce sales. We reverse-engineer exact search queries typed by high-net-worth clients looking for your service in Gurugram, Delhi NCR, and nationwide.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Geo-targeted landing page copy for local suburbs</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Programmatic meta titles & CTR-boosting descriptions</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Zero duplicate content penalty guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Schema markup for FAQ snippets in Google search</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 rounded-xl bg-gradient-to-br from-amber-500/10 via-slate-900 to-orange-500/10 border border-amber-500/30 text-center space-y-3">
              <div className="text-3xl font-black text-amber-300">#1 Organic Rank</div>
              <p className="text-xs text-slate-300">
                Turn your website into a permanent lead-generating asset that never stops working.
              </p>
              <button
                onClick={() => onOpenInquiry('Content & SEO Strategy')}
                className="w-full py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs transition-colors cursor-pointer shadow-lg shadow-amber-500/20"
              >
                Get Custom Content Strategy Roadmap
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
