import React from 'react';
import { ServicesSection } from '../components/ServicesSection';
import { SmartProfileDemo } from '../components/SmartProfileDemo';
import { BroadcastCRMSection } from '../components/BroadcastCRMSection';
import { GrowthCalculator } from '../components/GrowthCalculator';
import { CaseStudiesAndReviews } from '../components/CaseStudiesAndReviews';
import { BUSINESS_INFO } from '../data/servicesData';
import { SiteLogo } from '../components/SiteLogo';
import { SitePageRoute } from '../data/seoAutomationEngine';
import {
  MapPin,
  Phone,
  MessageCircle,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  Globe,
  Cpu,
  QrCode,
  Send
} from 'lucide-react';

interface ServicesPageProps {
  onOpenInquiry: (servicePrefill?: string) => void;
  onNavigate: (page: SitePageRoute) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenInquiry, onNavigate }) => {
  return (
    <div className="py-12 bg-[#070B19] text-left space-y-12">
      {/* Page 2 Header Banner with Gurugram Geo-Authority */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-b from-[#0E1738] via-[#091026] to-[#070B19] border border-amber-500/30 p-8 sm:p-14 text-center space-y-6 shadow-2xl glow-gold overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-amber-500/15 blur-3xl rounded-full pointer-events-none" />

          <div className="flex justify-center mb-2">
            <SiteLogo className="w-16 h-16" />
          </div>

          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
            <MapPin className="w-4 h-4 text-amber-400" />
            <span>Page 2: Core Technical Services, Local SEO & Smart QR Hub • Sector 67, Gurugram</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight max-w-4xl mx-auto">
            Automated <span className="gold-gradient-text">Web, Local SEO, QR Hub</span> & Broadcast CRM
          </h1>

          <p className="text-sm sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Engineered by <strong className="text-white">{BUSINESS_INFO.founder}</strong> in{' '}
            <strong className="text-amber-400">Sector 67, Gurugram, Haryana (122102)</strong> for instant Google Maps 3-Pack dominance, AI/LLM search citations, scannable digital vCards, and zero-latency WhatsApp CRM routing.
          </p>

          {/* 4 Core Pillar Quick Pills */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto pt-2 text-left">
            <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-start gap-2.5">
              <Globe className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-white block">Web Optimization</span>
                <span className="text-[11px] text-emerald-400 font-semibold">Inquire Now</span>
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-white block">Gurugram Local SEO</span>
                <span className="text-[11px] text-emerald-400 font-semibold">Get Quote</span>
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-start gap-2.5">
              <QrCode className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-white block">Smart Profile & QR Hub</span>
                <span className="text-[11px] text-emerald-400 font-semibold">Inquire Now</span>
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-start gap-2.5">
              <Send className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-white block">Netlify Broadcast CRM</span>
                <span className="text-[11px] text-emerald-400 font-semibold">Get Quote</span>
              </div>
            </div>
          </div>

          {/* Primary Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-3">
            <button
              onClick={() => onOpenInquiry('Complete Growth & Local SEO Suite')}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-orange-400 text-slate-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-xl shadow-amber-500/25 hover:brightness-105 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Get Custom Service Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent('Hi Gurvinder Ji, I want to inquire about your Local SEO, Smart QR Hub, and Web Optimization services in Gurugram.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-emerald-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-emerald-500/20 hover:brightness-110 transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-emerald-950" />
              <span>Inquire Now on WhatsApp</span>
            </a>

            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="px-5 py-3.5 rounded-xl bg-slate-900 border border-amber-500/50 text-amber-300 hover:text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-all"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Call: {BUSINESS_INFO.phone}</span>
            </a>
          </div>

          {/* Cross-Page Quick Navigation */}
          <div className="pt-3 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400">
            <span>Switch Page:</span>
            <button onClick={() => onNavigate('home')} className="text-amber-400 hover:underline font-semibold cursor-pointer">
              Page 1: Home
            </button>
            <span>•</span>
            <button onClick={() => onNavigate('creative')} className="text-amber-400 hover:underline font-semibold cursor-pointer">
              Page 3: Creative & Costumes
            </button>
            <span>•</span>
            <button onClick={() => onNavigate('builder')} className="text-amber-400 hover:underline font-semibold cursor-pointer">
              Page 4: Instant Website Builder
            </button>
            <span>•</span>
            <button onClick={() => onNavigate('contact')} className="text-amber-400 hover:underline font-semibold cursor-pointer">
              Page 5: Contact Gurugram HQ
            </button>
          </div>
        </div>
      </div>

      {/* 1. Detailed 4 Technical Service Suites */}
      <ServicesSection onOpenInquiry={onOpenInquiry} />

      {/* 2. Interactive Smart Digital Profiles & QR Code Simulator */}
      <SmartProfileDemo onOrderProfile={() => onOpenInquiry('Smart Digital Profiles & QR Codes')} />

      {/* 3. Automated Message Broadcast System (Netlify CRM) */}
      <BroadcastCRMSection onOpenInquiry={onOpenInquiry} />

      {/* 4. Interactive Lead & Inquiry Growth Simulator */}
      <GrowthCalculator onOpenInquiry={onOpenInquiry} />

      {/* 5. Case Studies & Verified Results */}
      <CaseStudiesAndReviews onOpenInquiry={onOpenInquiry} />
    </div>
  );
};
