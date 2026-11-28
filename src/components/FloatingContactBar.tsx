import React from 'react';
import { Phone, MessageCircle, Sparkles, ArrowUpRight, Bot } from 'lucide-react';
import { BUSINESS_INFO } from '../data/servicesData';
import { SiteLogo } from './SiteLogo';

interface FloatingContactBarProps {
  onOpenInquiry: () => void;
  onOpenChat?: () => void;
}

export const FloatingContactBar: React.FC<FloatingContactBarProps> = ({ onOpenInquiry, onOpenChat }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#070B19]/95 backdrop-blur-lg border-t border-slate-800 px-4 py-2.5 sm:py-3 shadow-2xl transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        
        {/* Left: Quick Founder & Brand Notice on Larger Screens */}
        <div className="hidden md:flex items-center gap-3 text-xs">
          <div className="w-9 h-9 flex-shrink-0">
            <SiteLogo className="w-9 h-9" />
          </div>
          <div>
            <span className="font-bold text-white block">
              JBAI Digital • {BUSINESS_INFO.founder}
            </span>
            <span className="text-slate-400 text-[11px]">
              Sector 67, Gurugram • Search & Maps Grounded
            </span>
          </div>
        </div>

        {/* Action Buttons: Direct Calling + WhatsApp + AI Chatbot + Audit Modal */}
        <div className="w-full md:w-auto flex items-center justify-between sm:justify-end gap-2 sm:gap-3">
          
          {/* Direct Call Button */}
          <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-amber-500/50 hover:bg-slate-800 text-amber-300 font-bold text-xs shadow-md transition-all active:scale-95"
            title="Direct Phone Call"
          >
            <Phone className="w-3.5 h-3.5 text-amber-400" />
            <span className="whitespace-nowrap">Call: {BUSINESS_INFO.phone}</span>
          </a>

          {/* Direct WhatsApp Button */}
          <a
            href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${BUSINESS_INFO.whatsappDefaultMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-110 text-emerald-950 font-black text-xs shadow-md shadow-emerald-500/20 transition-all active:scale-95"
            title="Instant WhatsApp"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-emerald-950" />
            <span className="whitespace-nowrap">WhatsApp</span>
          </a>

          {/* Gemini AI Advisor Trigger */}
          {onOpenChat && (
            <button
              onClick={onOpenChat}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-900/60 font-bold text-xs shadow-md transition-all cursor-pointer active:scale-95"
              title="Chat with JB AI Advisor (Search & Maps Grounded)"
            >
              <Bot className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span className="whitespace-nowrap hidden xs:inline">AI Advisor</span>
            </button>
          )}

          {/* Quick Inquiry Trigger */}
          <button
            onClick={onOpenInquiry}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-black text-xs hover:brightness-105 shadow-md shadow-amber-500/20 transition-all cursor-pointer"
          >
            <span>Free Audit</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

        </div>

      </div>
    </div>
  );
};
