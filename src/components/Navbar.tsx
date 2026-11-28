import React, { useState } from 'react';
import { Phone, MessageCircle, Menu, X, ArrowUpRight, MapPin, Sparkles, Rocket, Bot, Shield } from 'lucide-react';
import { BUSINESS_INFO } from '../data/servicesData';
import { SiteLogo } from './SiteLogo';

export type PageRoute = 'home' | 'services' | 'creative' | 'builder' | 'plans' | 'directory' | 'contact';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenInquiry: (servicePrefill?: string) => void;
  onOpenChat?: () => void;
  onOpenAdmin?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, onOpenInquiry, onOpenChat, onOpenAdmin }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const mainPages: { id: PageRoute; label: string; badge?: string; isSpecial?: boolean }[] = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services & QR Hub', badge: 'Local SEO' },
    { id: 'creative', label: 'Creative & Costumes', badge: 'Canva & GenAI' },
    { id: 'builder', label: 'List Your Business', badge: '15 Mins ⚡', isSpecial: true },
    { id: 'plans', label: 'Plans & Packages', badge: 'UPI 💳' },
    { id: 'directory', label: 'Business Directory', badge: 'Verified 🏢' },
    { id: 'contact', label: 'Contact HQ' }
  ];

  const handleNavClick = (pageId: PageRoute) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Banner for Local & Global Scope */}
      <div className="bg-[#0A1024] border-b border-slate-800 text-xs py-1.5 px-4 text-slate-300">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-amber-400 font-medium">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              Sector 67, Gurugram, Haryana
            </span>
            <span className="hidden sm:inline text-slate-600">|</span>
            <span className="text-slate-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Pan India & Global Operations
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="text-slate-400 hidden md:inline">
              Founder: <strong className="text-slate-200">{BUSINESS_INFO.founder}</strong>
            </span>
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="text-amber-300 hover:text-amber-200 font-bold flex items-center gap-1 transition-colors"
            >
              <Phone className="w-3 h-3 text-amber-400" />
              <span>Call: {BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#070B19]/95 backdrop-blur-md border-b border-slate-800/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo & Brand Identity */}
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 group text-left cursor-pointer"
          >
            <div className="w-12 h-12 flex-shrink-0 group-hover:scale-105 transition-transform">
              <SiteLogo className="w-12 h-12" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base sm:text-lg lg:text-xl tracking-tight text-white group-hover:text-amber-300 transition-colors">
                  JBAI DIGITAL
                </span>
                <span className="hidden xl:inline text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  AI SOLUTIONS
                </span>
              </div>
              <span className="text-xs text-slate-400 font-medium tracking-wide">
                JB Digital Marketing <span className="text-slate-600">•</span> Gurugram
              </span>
            </div>
          </button>

          {/* Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-1 p-1 bg-[#091024] border border-slate-800 rounded-2xl">
            {mainPages.map((page) => {
              const isActive = currentPage === page.id;
              return (
                <button
                  key={page.id}
                  onClick={() => handleNavClick(page.id)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : page.isSpecial
                      ? 'text-amber-300 hover:text-white hover:bg-amber-500/15'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {page.isSpecial && <Rocket className="w-3.5 h-3.5 text-[#FF4500]" />}
                  <span>{page.label}</span>
                  {page.badge && !isActive && (
                    <span className={`text-[9px] px-1.5 py-0.2 rounded border font-semibold ${
                      page.isSpecial
                        ? 'bg-[#FF4500]/20 text-[#FF6B00] border-[#FF4500]/30 animate-pulse'
                        : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    }`}>
                      {page.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Direct CTA Action Buttons */}
          <div className="hidden sm:flex items-center gap-2">
            {/* Direct Calling Button */}
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-amber-300 bg-slate-900 border border-amber-500/50 rounded-xl hover:border-amber-400 hover:text-white transition-all shadow-sm"
              title="Call Gurvinder Singh Barmi"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>Call: {BUSINESS_INFO.phone}</span>
            </a>

            {/* Direct WhatsApp Button */}
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${BUSINESS_INFO.whatsappDefaultMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-extrabold text-emerald-950 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-xl hover:brightness-110 shadow-md shadow-emerald-500/20 transition-all font-sans"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-emerald-950" />
              <span>WhatsApp</span>
            </a>

            {/* AI Advisor Chatbot Trigger */}
            {onOpenChat && (
              <button
                onClick={onOpenChat}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-cyan-300 bg-cyan-950/40 border border-cyan-500/40 rounded-xl hover:bg-cyan-900/50 hover:border-cyan-400 transition-all cursor-pointer shadow-sm"
                title="Chat with JB AI Advisor (Search & Maps Grounded)"
              >
                <Bot className="w-3.5 h-3.5 text-cyan-400" />
                <span>AI Advisor</span>
              </button>
            )}

            {/* Free Quote Trigger */}
            <button
              onClick={() => onOpenInquiry()}
              className="flex items-center gap-1 px-3 py-2 text-xs font-black text-slate-950 bg-gradient-to-r from-amber-400 to-orange-400 rounded-xl hover:brightness-105 shadow-md shadow-amber-500/20 transition-all cursor-pointer"
            >
              <span>Get Quote</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${BUSINESS_INFO.whatsappDefaultMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5 fill-emerald-400" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800 text-slate-200 border border-slate-700 hover:text-white"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0A1024] border-b border-slate-800 px-4 pt-3 pb-6 space-y-4">
            <div className="space-y-1 pb-3 border-b border-slate-800">
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 px-3">
                Switch Portal Pages:
              </span>
              {mainPages.map((page) => {
                const isActive = currentPage === page.id;
                return (
                  <button
                    key={page.id}
                    onClick={() => handleNavClick(page.id)}
                    className={`w-full px-4 py-3 rounded-xl text-left text-sm font-bold flex items-center justify-between transition-colors ${
                      isActive
                        ? 'bg-amber-500 text-slate-950'
                        : page.isSpecial
                        ? 'bg-[#FF4500]/15 text-[#FF6B00] border border-[#FF4500]/30'
                        : 'text-slate-200 hover:bg-slate-800 hover:text-amber-400'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {page.isSpecial && <Rocket className="w-4 h-4 text-[#FF4500]" />}
                      {page.label}
                    </span>
                    {isActive ? (
                      <span className="text-[10px] font-mono uppercase bg-slate-950 text-amber-400 px-2 py-0.5 rounded">
                        Active
                      </span>
                    ) : page.badge ? (
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                        page.isSpecial ? 'bg-[#FF4500] text-white' : 'text-rose-300 bg-rose-500/20'
                      }`}>
                        {page.badge}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* Direct Calling & WhatsApp in Mobile Drawer */}
            <div className="flex flex-col gap-2.5 pt-1">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-slate-900 border border-amber-500/60 text-amber-300 font-bold text-sm shadow-md"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call: {BUSINESS_INFO.phone}</span>
              </a>

              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${BUSINESS_INFO.whatsappDefaultMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-emerald-950 font-black text-sm shadow-md"
              >
                <MessageCircle className="w-4 h-4 fill-emerald-950" />
                <span>WhatsApp: {BUSINESS_INFO.whatsapp}</span>
              </a>

              {onOpenChat && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenChat();
                  }}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 font-bold text-sm shadow-md"
                >
                  <Bot className="w-4 h-4 text-cyan-400" />
                  <span>Chat with JB AI Advisor (Gemini)</span>
                </button>
              )}

              {onOpenAdmin && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAdmin();
                  }}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-slate-900 border border-amber-500/40 text-amber-400 font-bold text-sm shadow-md cursor-pointer"
                >
                  <Shield className="w-4 h-4 text-amber-400" />
                  <span>Admin Panel</span>
                </button>
              )}

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry();
                }}
                className="w-full py-3 rounded-xl bg-amber-400 text-slate-950 font-black text-sm shadow-lg shadow-amber-500/20 cursor-pointer"
              >
                Get Free Growth Audit & Quote
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
